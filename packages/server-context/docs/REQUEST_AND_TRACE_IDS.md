# Request and Trace IDs

This package provides automatic generation and management of request IDs and trace IDs for all incoming HTTP requests.

## Overview

Every HTTP request processed by the server is assigned two important identifiers:

1. **Request ID**: A unique UUID generated for each request
2. **Trace ID**: Either extracted from the incoming `Trace-ID` header or set to the request ID if no header is present

These identifiers are crucial for:

- Request tracking and correlation across services
- Debugging and troubleshooting
- Log aggregation and analysis
- Error correlation and reporting

## Features

### Automatic UUID Generation

Each request is automatically assigned a universally unique identifier (UUID v4) as its request ID. This ensures:

- No collisions across multiple servers or processes
- Unique identification even after service restarts
- Standard format that's widely recognized and supported

### Trace ID Propagation

The trace ID allows requests to be tracked across multiple services:

- If a request includes a `Trace-ID` header, that value is used as the trace ID
- If no `Trace-ID` header is present, the request ID is used as the trace ID
- This allows for distributed tracing across microservices

### Response Headers

Both identifiers are automatically included in the response headers:

- `Request-ID`: The unique request identifier
- `Trace-ID`: The trace identifier (either from the header or the request ID)

This allows clients to:

- Track specific requests for debugging
- Correlate requests and responses
- Include trace IDs in subsequent requests to maintain a trace chain

### Logging Integration

Both request ID and trace ID are automatically added to the Fastify logger context. This means:

- All log messages for a request include both identifiers
- Logs can be easily filtered by request or trace ID
- Distributed traces can be reconstructed from logs

## Usage

### Automatic Integration

The request and trace ID handling is automatically included when you call `registerMiddleware()` in your Fastify application:

```typescript
import { registerMiddleware } from '@msaspence/server-context'

// In your API registration
registerMiddleware(fastify, { package: '@msaspence/your-package-name' })
```

This automatically registers the `requestAndTraceIdsPlugin` along with other middleware.

### Manual Plugin Registration

You can also register the plugin directly if needed:

```typescript
import { requestAndTraceIdsPlugin } from '@msaspence/server-context'

fastify.register(requestAndTraceIdsPlugin)
```

### Accessing IDs in Route Handlers

Both identifiers are available on the request object:

```typescript
fastify.get('/example', async (request, reply) => {
  // Access the request ID
  const requestId = request.requestId

  // Access the trace ID
  const traceId = request.traceId

  // Use in your business logic
  request.log.info({ requestId, traceId }, 'Processing request')

  return { success: true }
})
```

### Propagating Trace IDs to External Services

When making requests to external services, include the trace ID in the request headers:

```typescript
fastify.get('/proxy', async (request, reply) => {
  const response = await fetch('https://external-service.com/api', {
    headers: {
      'Trace-ID': request.traceId,
      // other headers...
    },
  })

  return response.json()
})
```

This allows the trace to be followed across service boundaries.

### Client-Side Usage

When making requests from the client, you can:

1. **Read response headers** to get the request and trace IDs:

```javascript
fetch('/api/endpoint').then((response) => {
  const requestId = response.headers.get('Request-ID')
  const traceId = response.headers.get('Trace-ID')
  console.log('Request ID:', requestId)
  console.log('Trace ID:', traceId)
  return response.json()
})
```

2. **Include trace ID in subsequent requests** to maintain a trace chain:

```javascript
// Store the trace ID from the first request
let currentTraceId = null

// First request
fetch('/api/first')
  .then((response) => {
    currentTraceId = response.headers.get('Trace-ID')
    return response.json()
  })
  .then(() => {
    // Second request with the same trace ID
    return fetch('/api/second', { headers: { 'Trace-ID': currentTraceId } })
  })
```

## TypeScript Support

The plugin extends the `FastifyRequest` interface to include type definitions for both identifiers:

```typescript
declare module 'fastify' {
  interface FastifyRequest {
    requestId: string
    traceId: string
  }
}
```

This provides full TypeScript type safety when accessing these properties.

## Testing

The plugin includes comprehensive tests that verify:

- UUID generation for request IDs
- Trace ID extraction from headers
- Fallback to request ID when no trace header is present
- Response header inclusion
- Logger context integration

See `requestAndTraceIds.test.ts` for examples of how to test code that uses request and trace IDs.

## Best Practices

### Do's

- **Always propagate trace IDs** to downstream services to maintain trace chains
- **Include request/trace IDs in error messages** for easier debugging
- **Use trace IDs for correlation** across logs, metrics, and traces
- **Include both IDs in bug reports** to help with reproduction and debugging

### Don'ts

- **Don't use request IDs as security tokens** - they're meant for tracking, not authentication
- **Don't modify the request or trace ID** during request processing
- **Don't log sensitive data** along with request/trace IDs
- **Don't assume trace IDs are UUIDs** - they can be any string format chosen by the caller

## Integration with Other Features

### Database Transactions

The database connection plugin uses the request ID to name savepoints:

```typescript
const savepointName = `request_${request.requestId.replace(/[^a-zA-Z0-9_]/g, '_')}`
```

### Error Handling

The server error handler logs failures through Fastify, so request and trace IDs in the logger context can be used to correlate issues in Better Stack.

### Logging

All log messages automatically include request and trace IDs in their context:

```typescript
request.log.info('User action completed')
// Logs: { requestId: '...', traceId: '...', msg: 'User action completed', ... }
```

## Migration from Auto-Incrementing IDs

If you previously relied on auto-incrementing request IDs (0, 1, 2, etc.), note that:

1. **IDs are now UUIDs**: Change any code that expects numeric IDs
2. **IDs are guaranteed unique**: No need to worry about collisions across servers
3. **IDs persist after restarts**: No longer reset to 0 when the server restarts
4. **Database savepoint names**: Still work correctly as UUIDs are sanitized to valid identifiers

## Troubleshooting

### Request ID not appearing in logs

Ensure the `requestAndTraceIdsPlugin` is registered before other plugins that use the logger:

```typescript
// Correct order
server.register(requestAndTraceIdsPlugin)
server.register(otherPlugin)
```

### Trace ID not propagating

Verify that:

1. The incoming request includes a `Trace-ID` header
2. The header name is exactly `Trace-ID` (case-insensitive in HTTP)
3. The header value is a string (not an array)

### TypeScript errors about missing properties

Ensure you're importing the types from `@msaspence/server-context`:

```typescript
import type { FastifyRequest } from 'fastify'
import '@msaspence/server-context' // This augments the FastifyRequest type
```
