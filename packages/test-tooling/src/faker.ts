import { faker } from '@faker-js/faker'

declare module '@faker-js/faker' {
  interface DateModule {
    earlierToday(): Date
  }
}

faker.date.earlierToday = function (): Date {
  const to = new Date()
  const from = new Date(to)
  from.setHours(0, 0, 0, 0)

  return faker.date.between({ from, to })
}

export { faker }
