export type ConfigValue = string
export type ConfigObject = {
  [key: string]: ConfigObject | ConfigValue | undefined
}
export type Config = ConfigObject

export type GetConfig = (key: string) => ConfigObject | ConfigValue
export type HasConfig = (key: string) => boolean
export type ConfigType = 'string' | 'number' | 'boolean'
