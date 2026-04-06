import { startTelemetry } from './telemetry.ts'

await startTelemetry()
const { startServer } = await import('./main.ts')
await startServer()
