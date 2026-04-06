import { execSync } from 'node:child_process'

import { getConfig } from '@msaspence/config'

let cachedCommitSha: string | undefined

export function resolveCommitSha(): string {
  // Module-scoped memoization: once resolved (even as empty string) we reuse it.
  if (cachedCommitSha !== undefined) return cachedCommitSha

  // Attempt config first
  try {
    const fromConfig = getConfig('commitSha')
    if (typeof fromConfig === 'string') {
      cachedCommitSha = fromConfig.trim()
    }
  } catch {
    // missing/invalid config key is fine
  }

  // Fallback to git only if still unresolved
  if (!cachedCommitSha) {
    try {
      const fromGit = execSync('git rev-parse HEAD').toString().trim()
      if (fromGit) {
        cachedCommitSha = fromGit
      }
    } catch {
      // git not available or not a repository; leave as empty string
    }
  }

  return cachedCommitSha ?? ''
}
