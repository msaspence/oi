import { createRequire } from 'module'
import { delimiter, resolve } from 'node:path'

// Set NODE_CONFIG_DIR before any config imports
if (!process.env['NODE_CONFIG_DIR']) {
  const cwd = process.cwd()
  process.env['NODE_CONFIG_DIR'] = [
    resolve(cwd, '../../config'),
    resolve(cwd, 'config'),
  ].join(delimiter)
}

// Use createRequire to load config synchronously in ESM
const require = createRequire(import.meta.url)
export const config = require('config')
