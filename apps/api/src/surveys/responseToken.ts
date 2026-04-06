import { createHmac, timingSafeEqual } from 'node:crypto'

import { getConfig } from '@msaspence/config'

const TOKEN_SEPARATOR = '.'

type SurveyResponseTokenPayload = {
  email: string
  surveyId: string
}

function getSurveyResponseSecret() {
  return getConfig('@msaspence/api.surveyResponseSecret', 'string')
}

function sign(encodedPayload: string) {
  return createHmac('sha256', getSurveyResponseSecret())
    .update(encodedPayload)
    .digest('base64url')
}

export function createSurveyResponseToken(payload: SurveyResponseTokenPayload) {
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url')

  return `${encodedPayload}${TOKEN_SEPARATOR}${sign(encodedPayload)}`
}

export function parseSurveyResponseToken(
  token: string,
): SurveyResponseTokenPayload | null {
  const [encodedPayload, receivedSignature] = token.split(TOKEN_SEPARATOR)

  if (!encodedPayload || !receivedSignature) {
    return null
  }

  const expectedSignature = sign(encodedPayload)

  const receivedBuffer = Buffer.from(receivedSignature)
  const expectedBuffer = Buffer.from(expectedSignature)

  if (
    receivedBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(receivedBuffer, expectedBuffer)
  ) {
    return null
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as Partial<SurveyResponseTokenPayload>

    if (
      typeof payload.email !== 'string' ||
      payload.email.length === 0 ||
      typeof payload.surveyId !== 'string' ||
      payload.surveyId.length === 0
    ) {
      return null
    }

    return { email: payload.email, surveyId: payload.surveyId }
  } catch {
    return null
  }
}
