import { diag, DiagConsoleLogger, DiagLogLevel } from '@opentelemetry/api'
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node'
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'
import { NodeSDK } from '@opentelemetry/sdk-node'

import { getConfig, hasConfig } from '@msaspence/config'

let sdk: NodeSDK | null = null

export async function startTelemetry() {
  const endpoint = resolveTelemetryEndpoint()
  const token = resolveTelemetryToken()
  if (!isUsableTelemetryValue(endpoint) || !isUsableTelemetryValue(token)) {
    return null
  }

  if (sdk) {
    return sdk
  }

  if (resolveTelemetryLogLevel() === 'debug') {
    diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.DEBUG)
  }

  const serviceName = resolveTelemetryServiceName()
  const environment = resolveTelemetryEnvironment()
  const resourceAttributes = parseResourceAttributes(
    resolveTelemetryResourceAttributes(),
  )
  const traceExporter = new OTLPTraceExporter({
    headers: resolveTelemetryHeaders(token),
    url: buildTraceExportUrl(endpoint),
  })

  sdk = new NodeSDK({
    resource: resourceFromAttributes({
      'deployment.environment.name': environment,
      'service.name': serviceName,
      ...resourceAttributes,
    }),
    traceExporter,
    instrumentations: [
      getNodeAutoInstrumentations({
        '@opentelemetry/instrumentation-fastify': { enabled: false },
        '@opentelemetry/instrumentation-fs': { enabled: false },
        '@opentelemetry/instrumentation-http': {
          disableIncomingRequestInstrumentation: true,
          requireParentforOutgoingSpans: true,
        },
        '@opentelemetry/instrumentation-undici': {
          requireParentforSpans: true,
        },
      }),
    ],
  })

  await sdk.start()

  const shutdown = async () => {
    if (!sdk) {
      return
    }

    const currentSdk = sdk
    sdk = null
    await currentSdk.shutdown()
  }

  process.once('SIGTERM', () => {
    void shutdown()
  })

  process.once('SIGINT', () => {
    void shutdown()
  })

  return sdk
}

function buildTraceExportUrl(endpoint: string) {
  if (endpoint.endsWith('/v1/traces')) {
    return endpoint
  }

  return `${endpoint.replace(/\/$/, '')}/v1/traces`
}

function resolveTelemetryLogLevel() {
  return (
    (hasConfig('otel.logLevel') ? getConfig('otel.logLevel', 'string') : null) ||
    null
  )
}

function resolveTelemetryServiceName() {
  return (
    (hasConfig('otel.serviceName')
      ? getConfig('otel.serviceName', 'string')
      : null) ||
    'node-server'
  )
}

function resolveTelemetryEnvironment() {
  return (
    (hasConfig('otel.environment')
      ? getConfig('otel.environment', 'string')
      : null) ||
    process.env['NODE_ENV'] ||
    'development'
  )
}

function resolveTelemetryResourceAttributes() {
  return (
    (hasConfig('otel.resourceAttributes')
      ? getConfig('otel.resourceAttributes', 'string')
      : null) ||
    ''
  )
}

function parseResourceAttributes(attributes: string) {
  return Object.fromEntries(
    attributes
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const separatorIndex = entry.indexOf('=')
        if (separatorIndex === -1) {
          return [entry, '']
        }

        return [
          entry.slice(0, separatorIndex).trim(),
          entry.slice(separatorIndex + 1).trim(),
        ]
      }),
  )
}

function resolveTelemetryHeaders(token: null | string) {
  if (!token) {
    return undefined
  }

  return {
    Authorization: `Bearer ${token}`,
  }
}

function resolveTelemetryEndpoint() {
  return hasConfig('otel.endpoint')
    ? getConfig('otel.endpoint', 'string')
    : null
}

function resolveTelemetryToken() {
  return hasConfig('otel.token') ? getConfig('otel.token', 'string') : null
}

function isUsableTelemetryValue(value: null | string): value is string {
  if (!value) {
    return false
  }

  return !value.includes('<') && value !== '???'
}
