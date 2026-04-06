import { spawn } from 'node:child_process'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const projectRoot = process.cwd()
const workspaceRoot = path.resolve(projectRoot, '../..')
const inspectPort = process.env.SERVER_INSPECT_PORT

const watchedRoots = [
  path.join(projectRoot, 'src'),
  path.join(workspaceRoot, 'apps/api/src'),
  path.join(workspaceRoot, 'packages'),
  path.join(workspaceRoot, 'config'),
]

let child = null
let pollTimer = null
let restartTimer = null
let restartQueued = false
let shuttingDown = false
let previousSnapshot = new Map()

function log(message) {
  process.stdout.write(`[server-dev] ${message}\n`)
}

function createChildArgs() {
  const args = []

  if (inspectPort) {
    args.push(`--inspect=${inspectPort}`)
  }

  args.push('--experimental-strip-types', './src/bootstrap.ts')

  return args
}

function stopChild(signal = 'SIGTERM') {
  if (!child) return Promise.resolve()

  const runningChild = child
  child = null

  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      runningChild.kill('SIGKILL')
    }, 2_000)

    runningChild.once('exit', () => {
      clearTimeout(timeout)
      resolve()
    })

    runningChild.kill(signal)
  })
}

function startChild() {
  if (shuttingDown) return

  child = spawn('node', createChildArgs(), {
    cwd: projectRoot,
    stdio: 'inherit',
    env: process.env,
  })

  child.once('exit', (code, signal) => {
    const wasCurrent = child
    if (wasCurrent) {
      child = null
    }

    if (shuttingDown) {
      process.exit(code ?? 0)
      return
    }

    if (restartQueued) {
      restartQueued = false
      startChild()
      return
    }

    if (signal) {
      log(`server exited from ${signal}`)
      return
    }

    if (code && code !== 0) {
      log(`server exited with code ${code}; waiting for the next file change`)
      return
    }

    log('server exited cleanly; waiting for the next file change')
  })
}

async function restart(reason) {
  if (restartTimer) {
    clearTimeout(restartTimer)
  }

  restartTimer = setTimeout(async () => {
    restartTimer = null
    restartQueued = true
    log(`change detected in ${reason}; restarting server`)
    await stopChild()
    if (!child && restartQueued) {
      restartQueued = false
      startChild()
    }
  }, 150)
}

async function collectFiles(rootPath) {
  const entries = await readdir(rootPath, { withFileTypes: true })
  const files = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(rootPath, entry.name)
      if (entry.isDirectory()) {
        return collectFiles(entryPath)
      }

      return shouldWatchFile(entryPath) ? [entryPath] : []
    }),
  )

  return files.flat()
}

function shouldWatchFile(filePath) {
  return /\.(cts|json|json5|mts|ts|tsx)$/.test(filePath)
}

async function buildSnapshot() {
  const snapshot = new Map()
  const rootFiles = await Promise.all(
    watchedRoots.map(async (watchedRoot) => {
      try {
        return await collectFiles(watchedRoot)
      } catch {
        return []
      }
    }),
  )

  for (const watchedPath of rootFiles.flat()) {
    try {
      const fileStat = await stat(watchedPath)
      snapshot.set(watchedPath, `${fileStat.mtimeMs}:${fileStat.size}`)
    } catch {
      snapshot.set(watchedPath, 'missing')
    }
  }

  return snapshot
}

async function pollForChanges() {
  const nextSnapshot = await buildSnapshot()

  for (const [filePath, nextValue] of nextSnapshot.entries()) {
    const previousValue = previousSnapshot.get(filePath)
    if (previousValue !== nextValue) {
      previousSnapshot = nextSnapshot
      await restart(path.relative(projectRoot, filePath))
      return
    }
  }

  if (nextSnapshot.size !== previousSnapshot.size) {
    previousSnapshot = nextSnapshot
    await restart('workspace sources')
    return
  }

  previousSnapshot = nextSnapshot
}

async function main() {
  previousSnapshot = await buildSnapshot()
  pollTimer = setInterval(() => {
    void pollForChanges()
  }, 750)

  const shutdown = async (signal) => {
    if (shuttingDown) return
    shuttingDown = true

    log(`received ${signal}; shutting down`)

    if (restartTimer) {
      clearTimeout(restartTimer)
      restartTimer = null
    }

    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }

    await stopChild(signal)
    process.exit(0)
  }

  process.on('SIGINT', () => void shutdown('SIGINT'))
  process.on('SIGTERM', () => void shutdown('SIGTERM'))

  log('watching server and shared workspace sources')
  startChild()
}

await main()
