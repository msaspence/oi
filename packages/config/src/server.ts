import { type ZodType } from 'zod'

import type { ConfigValue } from './baseGetConfig.ts'
import { baseGetConfig } from './baseGetConfig.ts'
import type { Config, ConfigType } from './Config.ts'
import { config as nodeConfig } from './nodeConfig.js'

export class MissingConfigPropertyError extends Error {}

export function getConfig<
  T extends ConfigType | ZodType | undefined = undefined,
>(key: string, type?: T, defaultValue?: ConfigValue<T>) {
  return baseGetConfig(nodeConfig, key, type, defaultValue)
}

export function hasConfig(key: string) {
  return nodeConfig.has(key) || nodeConfig.has(`public.${key}`)
}

export const config: Config = nodeConfig.util.toObject()
