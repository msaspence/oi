export function hasFunctionProperty<
  T = unknown,
  K extends string | number = string | number,
>(x: unknown, ...names: K[]): x is { [M in K]: T } {
  return x instanceof Object && names.every((name) => name in x)
}
