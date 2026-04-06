import { Signer } from '@fastify/cookie'
import type { FastifyJWTOptions } from '@fastify/jwt'
import fastifyJwt from '@fastify/jwt'
import { kebabCase } from 'change-case'
import { createSigner, createVerifier } from 'fast-jwt'
import type {
  FastifyInstance,
  FastifyReply,
  InjectOptions,
  LightMyRequestResponse,
} from 'fastify'
import { DateTime, Duration } from 'luxon'
import type { ZodType } from 'zod'
import { z } from 'zod'

import { getConfig } from '@msaspence/config'

type FastifySessionOptions = Omit<
  FastifyJWTOptions,
  'secret' | 'decoratorName' | 'cookie'
> & { cookie?: { cookieName?: string; signed?: boolean; path?: string } }

type VerifyKey = `${string}JwtVerify`
function assertsRequestHasJwtVerify(
  request: unknown,
  namespace: string,
): asserts request is { [k in VerifyKey]: () => Promise<void> } {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (typeof (request as any)[`${namespace}JwtVerify`] !== 'function') {
    throw new Error(
      `Request does not have jwtVerify function for namespace: ${namespace}`,
    )
  }
}

function assertsReplyHasJwtSign(
  reply: unknown,
  namespace: string,
): asserts reply is {
  [k in `${typeof namespace}JwtSign`]: (
    value: unknown,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    options?: any,
  ) => Promise<string>
} {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (typeof (reply as any)[`${namespace}JwtSign`] !== 'function') {
    throw new Error(
      `Reply does not have jwtSign function for namespace: ${namespace}`,
    )
  }
}

export function createSession<
  N extends string = string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Z extends ZodType<any, any, any> = ZodType<any, any, any>,
  T extends z.output<Z> = z.output<Z>,
>(
  options: FastifySessionOptions & {
    namespace?: N
    validate: Z
    expiresIn?: number
  },
) {
  const namespace = options.namespace || 'default'
  const baseCookieName =
    options.cookie?.cookieName || `msaspence-${kebabCase(namespace)}-session`
  const envName = process.env.NODE_ENV || 'development'

  const cookieName = `${baseCookieName}-${envName}` // Add environment suffix to cookie name for consistent isolation across environments
  const {
    validate = z.any(),
    expiresIn = Duration.fromObject({ days: 7 }).as('seconds'),
    ...jwtOptions
  } = options

  const secret = getConfig('@msaspence/server-context.jwt.secret', 'string')
  const cookieSecret = getConfig(
    '@msaspence/server-context.cookie.secret',
    'string',
  )
  async function registerSession(fastify: FastifyInstance) {
    return fastify.register(fastifyJwt, {
      secret,
      decoratorName: namespace,
      namespace,
      ...jwtOptions,
      cookie: { cookieName, signed: true },
    })
  }

  const verifier = createVerifier({ key: secret })
  const cookieSigner = new Signer(cookieSecret, 'sha256')
  const decodeCookie = (token: string | undefined) => {
    if (!token) return
    const { value } = cookieSigner.unsign(token)
    return value && verifier(value)
  }

  const decodeResponseCookie = (response: LightMyRequestResponse) => {
    const { value: cookieValue } =
      response.cookies.reverse().find(({ name }) => name === cookieName) || {}
    return cookieValue && decodeCookie(cookieValue)
  }

  const encodeCookie = (
    value: z.input<Z>,
    expiresIn: string | number = '7d',
  ) => {
    const signer = createSigner({ key: secret, expiresIn })
    const sessionJwt = signer(value)
    return `${cookieName}=${cookieSigner.sign(sessionJwt)}`
  }
  const authorizedRequest = (request: InjectOptions, session: z.input<Z>) => {
    const cookie = encodeCookie(session)
    return {
      ...request,
      headers: {
        ...request.headers,
        cookie: [...(request.headers?.cookie || []), cookie].join('; '),
      },
    }
  }

  async function authenticate<
    AZ extends ZodType = Z,
    AT extends z.output<AZ> = z.output<AZ>,
  >(
    reply: FastifyReply,
    immediateValidate?: AZ | undefined,
    autoReply = true,
  ): Promise<AT> {
    const { request } = reply
    assertsRequestHasJwtVerify(request, namespace)
    try {
      await request[`${namespace}JwtVerify`]()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const maybeInvalidValue = (request as any)[namespace] as unknown
      const value = await getSession(reply)
      await signIn(reply, value)
      return immediateValidate
        ? (immediateValidate.parse(maybeInvalidValue) as AT)
        : value
    } catch (error) {
      if (autoReply) {
        // If autoReply is true, we send a 401 Unauthorized response
        await reply
          .status(401)
          .send({ error: 'Unauthorized', message: 'Authentication failed.' })
      }
      throw error
    }
  }

  async function getSession(
    reply: FastifyReply,
    { allowMissing = false }: { allowMissing?: boolean } = {},
  ): Promise<T> {
    const { request } = reply
    assertsRequestHasJwtVerify(request, namespace)
    try {
      await request[`${namespace}JwtVerify`]()
    } catch (error) {
      if (!allowMissing) throw error
      return validate.parse({})
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const maybeInvalidValue = (request as any)[namespace] as unknown
    return validate.parse(maybeInvalidValue)
  }

  async function signIn(reply: FastifyReply, value: T | null): Promise<void> {
    const validatedValue =
      value === null || !validate ? value : validate.parse(value)
    assertsReplyHasJwtSign(reply, namespace)
    const sessionJwt = await reply[`${namespace}JwtSign`](validatedValue, {
      expiresIn,
    })

    reply.setCookie(cookieName, sessionJwt, {
      httpOnly: true,
      signed: true,
      secure: true,
      sameSite: 'strict',
      expires: DateTime.now().plus({ seconds: expiresIn }).toJSDate(),
      path: jwtOptions.cookie?.path || '/',
      domain: getCookieDomainFromRequest(reply.request),
    })
  }

  function signOut(reply: FastifyReply): void {
    reply.setCookie(cookieName, '', {
      httpOnly: true,
      signed: true,
      secure: true,
      sameSite: 'strict',
      expires: DateTime.now().toJSDate(),
      path: jwtOptions.cookie?.path || '/',
      domain: getCookieDomainFromRequest(reply.request),
    })
  }

  return {
    registerSession,
    getSession,
    authenticate,
    signIn,
    signOut,
    decodeCookie,
    decodeResponseCookie,
    encodeCookie,
    authorizedRequest,
  }
}

function getCookieDomainFromRequest({ hostname }: { hostname: string }) {
  const normalizedHostname = hostname.replace(/:\d+$/, '')

  if (!normalizedHostname || normalizedHostname === 'localhost') return undefined
  if (normalizedHostname === 'lvh.me' || normalizedHostname.endsWith('.lvh.me')) {
    return 'lvh.me'
  }

  const parts = normalizedHostname.split('.')
  if (parts.length < 2) return undefined

  return parts.slice(-2).join('.')
}
