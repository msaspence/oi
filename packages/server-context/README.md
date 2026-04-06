# server-context

Server-side context and middleware for Fastify applications.

## Overview

This package provides essential server-side middleware and context for applications, including:

- **Request and Trace ID Management**: Automatic UUID generation for request IDs and trace ID propagation
- **Error Handling**: Fastify error logging with request and trace correlation
- **Session Management**: Session handling with secure cookies
- **Common Middleware**: CORS, cookie parsing, sensible defaults, and database connection management

## Documentation

- [Request and Trace IDs](./docs/REQUEST_AND_TRACE_IDS.md) - UUID request IDs and distributed tracing
## Usage

### Middleware Registration

```typescript
import { registerMiddleware } from '@msaspence/server-context'

// Register all middleware
registerMiddleware(fastify, { package: '@msaspence/your-package-name' })
```

This automatically registers:

- Request and trace ID generation
- CORS handling
- Cookie parsing with encryption
- Sensible error handling defaults
- Error logging that Better Stack can collect from container stdout

## Building

Run `nx build server-context` to build the library.

## Testing

Run `nx test server-context` to run the tests.
