import { BetterStackProvider } from './BetterStackProvider.tsx'

export function BetterStackErrorTrackingProvider({
  children,
  package: _packageName,
}: {
  children: React.ReactNode
  package: string
}) {
  return <BetterStackProvider>{children}</BetterStackProvider>
}
