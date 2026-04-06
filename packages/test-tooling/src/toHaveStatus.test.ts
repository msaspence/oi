import { describe, expect, it } from 'vitest'

describe('toHaveStatus custom matcher', () => {
  describe('when status matches', () => {
    it('passes with status property', () => {
      expect.assertions(2)
      const response = { status: 200, payload: '{"message": "success"}' }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).not.toThrow()
    })

    it('passes with statusCode property', () => {
      expect.assertions(2)
      const response = { statusCode: 404, body: '{"error": "not found"}' }

      expect(() => {
        expect(response).toHaveStatus(404)
      }).not.toThrow()
    })
  })

  describe('when status does not match', () => {
    it('fails and includes response body in error message for Fastify inject response', () => {
      expect.assertions(6)
      const response = {
        statusCode: 400,
        payload:
          '{"error": "validation failed", "details": ["email required"]}',
      }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Expected response to have status 200/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Received status: 400/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/validation failed/)
    })

    it('fails and includes response body for other response formats', () => {
      expect.assertions(6)
      const response = {
        status: 500,
        body: { error: 'internal server error', code: 'INTERNAL_ERROR' },
      }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Expected response to have status 200/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Received status: 500/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/internal server error/)
    })

    it('fails and includes response body for axios-style responses', () => {
      expect.assertions(6)
      const response = {
        status: 401,
        data: { message: 'unauthorized', requiresAuth: true },
      }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Expected response to have status 200/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Received status: 401/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/unauthorized/)
    })

    it('handles responses with no status property', () => {
      expect.assertions(4)
      const response = { payload: '{"data": "some data"}' }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Expected response to have status 200/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/No status found in response/)
    })

    it('handles responses with no body', () => {
      expect.assertions(6)
      const response = { status: 204 }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Expected response to have status 200/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Received status: 204/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/No response body available/)
    })

    it('handles non-serializable response bodies gracefully', () => {
      expect.assertions(4)
      const circularRef: Record<string, unknown> = {}
      circularRef.self = circularRef

      const response = { status: 500, body: circularRef }

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Expected response to have status 200/)

      expect(() => {
        expect(response).toHaveStatus(200)
      }).toThrowError(/Unable to serialize response body/)
    })
  })

  it('renders the respond body in the error message', () => {
    expect.assertions(6)
    const response = {
      statusCode: 422,
      payload:
        '{"error": "validation_error", "fields": {"email": "required", "password": "too_short"}}',
    }

    // Standard toBe would only show "expected 200 but received 422"
    // Our custom matcher shows the full response body for debugging
    expect(() => {
      expect(response).toHaveStatus(200)
    }).toThrowError(/validation_error/)

    expect(() => {
      expect(response).toHaveStatus(200)
    }).toThrowError(/email.*required/)

    expect(() => {
      expect(response).toHaveStatus(200)
    }).toThrowError(/password.*too_short/)
  })

  it('handles string response bodies', () => {
    expect.assertions(2)
    const response = { status: 400, body: 'Bad Request' }

    expect(() => {
      expect(response).toHaveStatus(200)
    }).toThrowError(/Bad Request/)
  })

  it('handles null/undefined response bodies', () => {
    expect.assertions(4)
    const response1 = { status: 400, body: null }
    const response2 = { status: 400, body: undefined }

    expect(() => {
      expect(response1).toHaveStatus(200)
    }).toThrowError(/Expected response to have status 200/)

    expect(() => {
      expect(response2).toHaveStatus(200)
    }).toThrowError(/Expected response to have status 200/)
  })

  it('handles zero status code', () => {
    expect.assertions(2)
    const response = { status: 0, body: 'Network error' }

    expect(() => {
      expect(response).toHaveStatus(200)
    }).toThrowError(/Received status: 0/)
  })
})
