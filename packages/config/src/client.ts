import { get as getProperty } from 'es-toolkit/compat'
import type { ZodType } from 'zod'

import { baseGetConfig } from './baseGetConfig.ts'
import type { Config, ConfigType } from './Config.ts'

// @ts-expect-error - CONFIG is inserted by the build process
export const config: Config = CONFIG
export class MissingConfigPropertyError extends Error {}

const pseudoNodeConfig = {
  has: (k: string) => getProperty(config, k) !== undefined,
  get: (k: string) => getProperty(config, k),
}
export function getConfig<
  T extends ConfigType | ZodType | undefined = undefined,
>(key: string, type?: T) {
  return baseGetConfig(pseudoNodeConfig, key, type)
}

export const hasConfig = pseudoNodeConfig.has
