import { useDebugMode } from '@msaspence/client-context'

export function Debug({ children }: { children: React.ReactNode }) {
  const { isDebugMode } = useDebugMode()

  if (!isDebugMode) return null

  return children
}
