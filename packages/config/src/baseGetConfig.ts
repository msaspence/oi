import { z, ZodType } from 'zod'

export class MissingConfigPropertyError extends Error {}
type ValidTypes = 'string' | 'number' | 'boolean'

export type ConfigValue<T> = T extends ZodType
  ? ReturnType<T['parse']>
  : T extends 'string'
    ? string
    : T extends 'number'
      ? number
      : T extends 'boolean'
        ? boolean
        : unknown
export function baseGetConfig<
  T extends ValidTypes | ZodType | undefined = undefined,
>(
  config: { has: (key: string) => boolean; get: (key: string) => unknown },
  key: string,
  type?: T,
  defaultValue?: ConfigValue<T>,
): ConfigValue<T> {
  const presentKey = config.has(key) ? key : `public.${key}` // also check in public for client-side config that we might want to use on the server
  const value = config.get(config.has(presentKey) ? presentKey : key)
  if (value === undefined) {
    if (defaultValue !== undefined) {
      return defaultValue
    }
    throw new MissingConfigPropertyError(`Config key ${key} not found`)
  }
  if (type instanceof ZodType) {
    return type.parse(value)
  }
  if (type === 'boolean')
    return z
      .preprocess((value) => {
        if (value === 'false') return false
        if (value === 'true') return true
        return value
      }, z.boolean())
      .parse(value) as never
  if (type === 'number') return z.coerce.number().parse(value) as never
  if (type === 'string') return z.string().parse(value) as never

  return value as never
}
