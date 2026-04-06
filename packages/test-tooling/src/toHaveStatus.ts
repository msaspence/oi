import { expect } from 'vitest'

// Interface for HTTP response objects
interface HttpResponse {
  status?: number
  statusCode?: number
  payload?: string
  body?: unknown
  data?: unknown
}

// Custom matcher for HTTP status codes with enhanced error output

expect.extend({
  toHaveStatus(received: HttpResponse, expected: number) {
    const actualStatus = received.status ?? received.statusCode
    const pass = actualStatus === expected

    // Extract response body for debugging
    let responseBody = ''
    try {
      const bodyProp = received.payload ?? received.body ?? received.data
      if (bodyProp !== undefined) {
        responseBody =
          typeof bodyProp === 'string'
            ? prettifyJson(bodyProp)
            : JSON.stringify(bodyProp, null, 2)
      }
    } catch {
      responseBody = '[Unable to serialize response body]'
    }

    const statusText =
      actualStatus !== undefined
        ? `Received status: ${actualStatus}`
        : 'No status found in response'

    return {
      message: () =>
        [
          `Expected response ${pass ? 'not ' : ''}to have status ${expected}`,
          statusText,
          responseBody
            ? `Response body: ${responseBody}`
            : 'No response body available',
        ].join('\n'),
      pass,
    }
  },
})

function prettifyJson(json: string) {
  try {
    return JSON.stringify(JSON.parse(json), null, 2)
  } catch {
    return json
  }
}
