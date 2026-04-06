import { useMemo } from 'react'

import { getConfig, hasConfig } from '@msaspence/config'

export function Status() {
  const commitSha = useCommitSha()
  return (
    <pre style={{ padding: 16 }}>
      {JSON.stringify({ status: 'ok', commitSha }, null, 2)}
    </pre>
  )
}

export function useCommitSha() {
  return useMemo(() => {
    if (hasConfig('commitSha')) return getConfig('commitSha', 'string')
    if (hasConfig('public.commitSha'))
      return getConfig('public.commitSha', 'string')
    return ''
  }, [])
}
