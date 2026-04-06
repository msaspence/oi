import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { type IndexHtmlTransformHook, type Plugin } from 'vite'

type FontFile = { absPath: string; relFromFontsRoot: string; ext: string }

function isFontFile(file: string): boolean {
  return /\.(woff2?|ttf|otf)$/i.test(file)
}

function fontTypeAttr(ext: string): string | undefined {
  switch (ext.toLowerCase()) {
    case 'woff2':
      return 'font/woff2'
    case 'woff':
      return 'font/woff'
    case 'ttf':
      return 'font/ttf'
    case 'otf':
      return 'font/otf'
    default:
      return undefined
  }
}

function walkFonts(dir: string, baseDir: string, out: FontFile[]): void {
  const entries = fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true })
    : []
  for (const entry of entries) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walkFonts(p, baseDir, out)
    } else if (entry.isFile() && isFontFile(entry.name)) {
      const rel = path.relative(baseDir, p).split(path.sep).join('/')
      const ext = path.extname(entry.name).slice(1)
      out.push({ absPath: p, relFromFontsRoot: rel, ext })
    }
  }
}

export function preloadFontsPlugin(): Plugin {
  const fontsRelativeRoot = 'packages/clicable/fonts'
  let fontsAbsRoot = ''
  let base = '/'
  let isBuild = false
  // cache discovered fonts for dev and build phases
  let fonts: FontFile[] = []

  return {
    name: 'msaspence-preload-fonts',
    enforce: 'post',
    configResolved({ base: resolvedBase, command }) {
      base = resolvedBase || '/'
      // normalize base to ensure it ends with a single '/'
      if (!base.endsWith('/')) base = `${base}/`
      isBuild = command === 'build'
      const currentDir = path.dirname(fileURLToPath(import.meta.url))
      fontsAbsRoot = path.resolve(currentDir, '../../../..', fontsRelativeRoot)
      fonts = []
      walkFonts(fontsAbsRoot, fontsAbsRoot, fonts)
    },
    // Serve the fonts under their workspace-relative URL for dev requests
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || ''
        const prefix = `${base}${fontsRelativeRoot}/`
        if (!url.startsWith(prefix) && url !== prefix.slice(0, -1))
          return next()

        // Map URL to absolute path, ensuring it stays within fontsAbsRoot
        const rel = url.replace(prefix, '').replace(/^\//, '')
        const target = path.resolve(fontsAbsRoot, rel)
        if (!target.startsWith(fontsAbsRoot)) return next()
        if (!fs.existsSync(target) || fs.statSync(target).isDirectory())
          return next()

        // Set correct MIME type and caching for font files
        const ext = path.extname(target).slice(1)
        const type = fontTypeAttr(ext) ?? 'application/octet-stream'
        res.setHeader('Content-Type', type)
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')

        fs.createReadStream(target)
          .on('error', () => next())
          .pipe(res)
      })
    },
    transformIndexHtml: ((html, ctx) => {
      if (isBuild && ctx?.bundle) {
        const emittedFontFiles: Array<{ fileName: string; typeAttr?: string }> =
          []
        for (const out of Object.values(ctx.bundle)) {
          if (out.type !== 'asset') continue
          const fileName = out.fileName
          if (!isFontFile(fileName)) continue
          const ext = path.extname(fileName).slice(1)
          emittedFontFiles.push({ fileName, typeAttr: fontTypeAttr(ext) })
        }
        if (emittedFontFiles.length === 0) return html
        const tags = emittedFontFiles.map(({ fileName, typeAttr }) => ({
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'font',
            href: `${base}${fileName}`,
            ...(typeAttr ? { type: typeAttr } : {}),
            crossorigin: 'anonymous',
          },
          injectTo: 'head' as const,
        }))
        return { html, tags }
      }

      // Dev: inject preload tags that point to workspace fonts handled by middleware
      if (fonts.length === 0) return html
      const tags = fonts.map((f) => {
        const type = fontTypeAttr(f.ext)
        const href = `${base}${fontsRelativeRoot}/${f.relFromFontsRoot}`
        return {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'font',
            href,
            ...(type ? { type } : {}),
            crossorigin: 'anonymous',
          },
          injectTo: 'head' as const,
        }
      })
      return { html, tags }
    }) as IndexHtmlTransformHook,
    generateBundle(_options, bundle) {
      if (!isBuild) return
      const emittedFontFiles: Array<{ fileName: string; typeAttr?: string }> =
        []
      for (const out of Object.values(bundle)) {
        if (out.type !== 'asset') continue
        const fileName = out.fileName
        if (!isFontFile(fileName)) continue
        const ext = path.extname(fileName).slice(1)
        emittedFontFiles.push({ fileName, typeAttr: fontTypeAttr(ext) })
      }
      if (emittedFontFiles.length === 0) return
      const insertion = emittedFontFiles
        .map(({ fileName, typeAttr }) => {
          const href = `${base}${fileName}`
          const type = typeAttr ? ` type="${typeAttr}"` : ''
          return `<link rel="preload" as="font" href="${href}"${type} crossorigin="anonymous">`
        })
        .join('\n')
      for (const out of Object.values(bundle)) {
        if (out.type === 'asset' && /\.html?$/i.test(out.fileName)) {
          const srcAny = out.source as unknown
          const htmlStr =
            typeof srcAny === 'string'
              ? (srcAny as string)
              : Buffer.from(srcAny as Uint8Array).toString('utf-8')
          const updated = htmlStr.includes('</head>')
            ? htmlStr.replace('</head>', `${insertion}\n</head>`)
            : `${insertion}\n${htmlStr}`
          out.source = updated
        }
      }
    },
  }
}
