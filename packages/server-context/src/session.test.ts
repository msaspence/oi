import fastifyCookie from '@fastify/cookie'
import type { LightMyRequestResponse } from 'fastify'
import fastify, { type FastifyInstance } from 'fastify'
import { DateTime, Duration } from 'luxon'
import type { ZodType } from 'zod'
import { z, ZodError } from 'zod'

import { createSession } from './session.ts'

interface MakeAppCallback {
  (
    request: import('fastify').FastifyRequest,
    reply: import('fastify').FastifyReply,
  ): Promise<void>
}

async function makeTestApp(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  session: ReturnType<typeof createSession<string, ZodType, z.output<any>>>,
  signInControllerAction?: MakeAppCallback,
  authenticateControllerAction?: MakeAppCallback,
  signedOutControllerAction?: MakeAppCallback,
): Promise<
  [
    LightMyRequestResponse | undefined,
    LightMyRequestResponse | undefined,
    LightMyRequestResponse | undefined,
  ]
> {
  const app: FastifyInstance = fastify()
  await session.registerSession(app)
  app.register(fastifyCookie, { secret: 'a-secret' })
  if (signInControllerAction) {
    app.get('/sign-in', async (req, reply) => {
      await signInControllerAction(req, reply)
      return 'ok'
    })
  }
  if (authenticateControllerAction) {
    app.get('/authenticate', async (...args: Parameters<MakeAppCallback>) => {
      await authenticateControllerAction(...args)
      return 'ok'
    })
  }
  if (signedOutControllerAction) {
    app.get('/sign-out', async (...args: Parameters<MakeAppCallback>) => {
      await signedOutControllerAction(...args)
      return 'ok'
    })
  }
  await app.ready()
  const signInResponse =
    signInControllerAction &&
    (await app.inject({ method: 'GET', url: '/sign-in' }))
  const authenticateResponse =
    authenticateControllerAction &&
    (await app.inject({
      method: 'GET',
      url: '/authenticate',
      headers: { cookie: signInResponse?.headers['set-cookie'] },
    }))
  const signOutResponse =
    signedOutControllerAction &&
    (await app.inject({
      method: 'GET',
      url: '/sign-out',
      headers: { cookie: authenticateResponse?.headers['set-cookie'] },
    }))
  return [signInResponse, authenticateResponse, signOutResponse]
}

describe('createSession', () => {
  describe('signIn', () => {
    it('validates the session value against the session schema', async () => {
      expect.assertions(3)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })
      let thrownError: Error | undefined
      const [response] = await makeTestApp(session, async (req, reply) => {
        try {
          await session.signIn(reply, {
            userId: 'not a number' as unknown as number,
          })
        } catch (error) {
          thrownError = error as Error
          throw error
        }
      })
      expect(thrownError).toBeInstanceOf(z.ZodError)
      expect(
        thrownError instanceof ZodError && thrownError.issues[0],
      ).toMatchObject({
        expected: 'number',
        code: 'invalid_type',
        path: ['userId'],
        message: 'Expected number, received string',
      })
      expect(response).toHaveStatus(500)
    })

    it('generates a JWT and sets it in a cookie', async () => {
      const oneWeekInSeconds = Duration.fromObject({ weeks: 1 }).as('seconds')
      const start = DateTime.now()
        .plus({ seconds: oneWeekInSeconds })
        .startOf('second')

      expect.assertions(2)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })

      const [response] = await makeTestApp(session, async (req, reply) => {
        await session.signIn(reply, { userId: 123 })
      })

      expect(response?.cookies[0]).toMatchObject({
        name: 'msaspence-default-session-test',
        path: '/',
        httpOnly: true,
        secure: true,
        sameSite: 'Strict',
      })
      const end = DateTime.now()
        .plus({ seconds: oneWeekInSeconds })
        .endOf('second')
      expect(response?.cookies[0]?.expires).toBeBetween(
        start.toJSDate(),
        end.toJSDate(),
      )
    })

    it('allows the cookie name to be configured', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        namespace: 'my',
      })
      const [response] = await makeTestApp(session, async (req, reply) => {
        await session.signIn(reply, { userId: 123 })
      })

      expect(response?.cookies[0]?.name).toBe('msaspence-my-session-test')
    })

    it('allows the cookie path to be configured', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        cookie: { path: '/custom-path' },
      })
      const [response] = await makeTestApp(session, async (req, reply) => {
        await session.signIn(reply, { userId: 123 })
      })

      expect(response?.cookies[0]?.path).toBe('/custom-path')
    })

    it('allows the cookie expires to be configured', async () => {
      expect.assertions(1)
      const expiresIn = Duration.fromObject({ days: 3 }).as('seconds')
      const start = DateTime.now()
        .plus({ seconds: expiresIn })
        .startOf('second')
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        expiresIn,
      })
      const [response] = await makeTestApp(session, async (req, reply) => {
        await session.signIn(reply, { userId: 123 })
      })
      const end = DateTime.now().plus({ seconds: expiresIn }).endOf('second')
      expect(response?.cookies[0]?.expires).toBeBetween(
        start.toJSDate(),
        end.toJSDate(),
      )
    })

    it('expires the JWT at the same time as the cookie', async () => {
      expect.assertions(3)

      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })
      let thrownError: Error | undefined
      const [, response] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 123 })
          vi.setSystemTime(DateTime.now().plus({ days: 8 }).toJSDate())
        },
        async (_, reply) => {
          try {
            await session.authenticate(reply)
          } catch (error) {
            thrownError = error as Error
            throw error
          }
        },
      )
      expect(thrownError).toBeInstanceOf(Error)
      expect(thrownError?.message).toBe('Authorization token expired')
      expect(response).toHaveStatus(401)
    })

    it('suffixes the cookie name with NODE_ENV in non-local envs', async () => {
      expect.assertions(1)
      const oldEnv = process.env.NODE_ENV
      process.env.NODE_ENV = 'staging'
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        namespace: 'my',
      })
      const [response] = await makeTestApp(session, async (req, reply) => {
        await session.signIn(reply, { userId: 42 })
      })
      expect(response?.cookies[0]?.name).toBe('msaspence-my-session-staging')
      process.env.NODE_ENV = oldEnv
    })

    // Cookie names are always suffixed now, so no special development case

    it('sets cookie domain to lvh.me for subdomains', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        namespace: 'my',
      })
      // makeTestApp injects without hostname; we need to simulate hostname via request/reply
      const app: FastifyInstance = fastify()
      await session.registerSession(app)
      app.register(fastifyCookie, { secret: 'a-secret' })
      app.get('/sign-in', async (req, reply) => {
        Object.defineProperty(req, 'hostname', { value: 'api.lvh.me' })
        await session.signIn(reply, { userId: 1 })
        return 'ok'
      })
      await app.ready()
      const response = await app.inject({ method: 'GET', url: '/sign-in' })
      expect(response.cookies[0]?.domain).toBe('lvh.me')
      await app.close()
    })

    it('sets cookie domain to example.com for subdomains', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        namespace: 'my',
      })
      const app: FastifyInstance = fastify()
      await session.registerSession(app)
      app.register(fastifyCookie, { secret: 'a-secret' })
      app.get('/sign-in', async (req, reply) => {
        Object.defineProperty(req, 'hostname', { value: 'api.example.com' })
        await session.signIn(reply, { userId: 1 })
        return 'ok'
      })
      await app.ready()
      const response = await app.inject({ method: 'GET', url: '/sign-in' })
      expect(response.cookies[0]?.domain).toBe('example.com')
      await app.close()
    })

    it('omits cookie domain for localhost', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
        namespace: 'my',
      })
      const app: FastifyInstance = fastify()
      await session.registerSession(app)
      app.register(fastifyCookie, { secret: 'a-secret' })
      app.get('/sign-in', async (req, reply) => {
        Object.defineProperty(req, 'hostname', { value: 'localhost' })
        await session.signIn(reply, { userId: 1 })
        return 'ok'
      })
      await app.ready()
      const response = await app.inject({ method: 'GET', url: '/sign-in' })
      expect(response.cookies[0]?.domain).toBeUndefined()
      await app.close()
    })
  })

  describe('authenticate', () => {
    it('validates the JWT value against the authentication schema', async () => {
      expect.assertions(3)
      const session = createSession({
        validate: z.object({ userId: z.string() }),
      })
      let thrownError: Error | undefined
      const [, response] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 'not a number' })
        },
        async (req, reply) => {
          try {
            await session.authenticate(reply, z.object({ userId: z.number() }))
          } catch (error) {
            thrownError = error as Error
            throw error
          }
        },
      )
      expect(thrownError).toBeInstanceOf(z.ZodError)
      expect(
        thrownError instanceof ZodError && thrownError.issues[0],
      ).toMatchObject({
        expected: 'number',
        code: 'invalid_type',
        path: ['userId'],
        message: 'Expected number, received string',
      })
      expect(response).toHaveStatus(401)
    })

    it('refreshes the cookie with a new JWT', async () => {
      expect.assertions(3)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })
      const [signInResponse, authenticateResponse] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 123 })
          vi.setSystemTime(DateTime.now().plus({ days: 1 }).toJSDate())
        },
        async (req, reply) => {
          await session.authenticate(reply)
        },
      )
      const signInCookie = signInResponse?.cookies[0]
      const signInExpiresAt = signInCookie?.expires?.getTime()
      const authenticateCookie = authenticateResponse?.cookies[0]
      const authenticateExpiresAt = authenticateCookie?.expires?.getTime() || 0
      expect(signInCookie?.value).not.toBe(authenticateCookie?.value)
      expect(signInExpiresAt).toBeLessThan(authenticateExpiresAt)
      expect(authenticateCookie?.sameSite).toBe('Strict')
    })

    it('responds with 401 if authentication fails', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({
          userId: z.number(),
          somethingElse: z.string().optional(),
        }),
      })
      const [, response] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 123 })
          vi.setSystemTime(DateTime.now().plus({ days: 1 }).toJSDate())
        },
        async (req, reply) => {
          await session.authenticate(
            reply,
            z.object({ somethingElse: z.string() }),
          )
        },
      )
      expect(response).toHaveStatus(401)
    })

    it('returns the authenticated value', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })
      const [, response] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 123 })
        },
        async (req, reply) => {
          const value = await session.authenticate(reply)
          reply.send(value)
        },
      )
      expect(response?.payload).toBe(JSON.stringify({ userId: 123 }))
    })
  })

  describe('signOut', () => {
    it('expires the cookie', async () => {
      expect.assertions(2)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })
      const [, , signOutResponse] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 123 })
        },
        async (req, reply) => {
          await session.authenticate(reply)
        },
        async (req, reply) => {
          await session.signOut(reply)
        },
      )
      expect(signOutResponse?.cookies[0]?.expires).toBeBeforeOrEqualTo(
        DateTime.now().toJSDate(),
      )
      expect(signOutResponse?.cookies[0]?.sameSite).toBe('Strict')
    })

    it('clears the JWT from the cookie', async () => {
      expect.assertions(1)
      const session = createSession({
        validate: z.object({ userId: z.number() }),
      })
      const [, , signOutResponse] = await makeTestApp(
        session,
        async (req, reply) => {
          await session.signIn(reply, { userId: 123 })
        },
        async (req, reply) => {
          await session.authenticate(reply)
        },
        async (req, reply) => {
          await session.signOut(reply)
        },
      )
      expect(signOutResponse?.cookies[0]?.value.split('.')[0]).toBe('')
    })
  })
})
