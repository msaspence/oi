export function indexedHash<T, K extends keyof T>(
  items: K extends 'id'
    ? (T & { id: string | number })[]
    : (T & { [key in K]: string | number })[],
  key: K | 'id' = 'id',
): Record<string | number, T> {
  return items.reduce(
    (acc, item) => {
      const keyValue = item[key as keyof T] as string | number
      acc[keyValue] = item
      return acc
    },
    {} as { [key: string | number]: T },
  )
}
