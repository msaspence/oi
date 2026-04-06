import { useEffect } from 'react'

export function DocumentTitle({ children }: { children: string }) {
  useEffect(() => {
    document.title = children
  }, [children])
  return null
}
