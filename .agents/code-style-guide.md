---
trigger: always_on
---

---

## trigger: always_on

# Project Instructions for GitHub Copilot

## CRITICAL: Package Management Rules

- **ALWAYS use `pnpm` commands, NEVER use `npm` or `yarn`**
- **ALWAYS use `nx` targets instead of package.json scripts**
- **NEVER run `npm install`, `npm run`, `yarn install`, etc.**
- **ALWAYS** Use `pnpm install` for installing dependencies
- **ALWAYS** Use `nx <target> <project>` for running tasks
- **ALWAYS** Ensure all dependencies are listed in the root `package.json` not in the individual packages

## Targets

- These packages are buildless modules, only the client side packages under `./apps` are built for deployment
- **Typecheck with `nx checktypes <project>`**
- **Lint with `nx lint <project>`**
- **Test with `nx test <project>`**
- Many linting errors can be fixed automatically with `nx run-many -t lint -- --fix`

## Testing Requirements

- Write tests for all business logic
  - For server-side code this SHOULD typically be done at the HTTP interface with fastify's `app.inject` method
  - For client-side code it is more varied but testing components as a user would experience them is important. With this in mind most tests should be on a single page-size component.
- **MUST** Use Vitest as your test runner
- **SHOULD** Avoid test hooks like `beforeEach` or `afterEach` use reusable functions instead
- **SHOULD** Aim for 80%+ code coverage
- **MUST** Avoid mocking code. External dependencies that are libraries are to be considered implementation details and not mocked if you can at all help it.
- **MUST** Test postgresql interactions with the `setupTestDatabase` from `@msaspence/db/testing` this will run DB queries in a transaction that will be rolled back at the end of the test. Queries contain logic and must be part of the test.
- **SHOULD** Avoid mocking third-party dependencies, except where the dependency is an IO interface that is not the PSQL DB. This means that if a function relies on an external service like an HTTP API you should mock that service in your tests. Do so at the package boundary, IE consider any IO interface eg HTTP an implementation detail and do not mock it.
- **SHOULD** Client side tests can use the `mockTsRest` to mock the API calls.
- **MUST** each test must include a `expect.assertions(n)` call to ensure the expected number of assertions are made
- **MUST** test descriptions must describe what it does not what it should do eg "it('does this')" not "it('should do this')"
- **SHOULD** use a testing matrix rather than multiple assertions in a single test
- **MUST** Use the test interface to run tests rather than commands on the CLI

## Code Style

- **Use TypeScript for all code**
- **Import paths should include the file extension, e.g., `import { something } from './file.ts'`**
- **Top level functions should be defined as `function name() {}` not `const name = () => {}`**
- **wherever you find function definition at the top level if it can convert to a function declaration do so**
- **Use `import` statements for all imports**
- **Use `export` statements for all exports**
- **Use `const` for variables that are not reassigned**
- **Use `let` only when a variable needs to be reassigned**
- **Never** import react as `import * as React` **ALWAYS** import methods, classes and types from React methods and types should be import explicitly and individually from 'react' and not accessed as React.useState or React.useEffect\*\*
- **Never** import react as `import * as React` **ALWAYS** import methods, classes and types from React methods explicitly and individually eg `import { useState, useEffect } from 'react'`
- **wherever possible code should be exported where it is defined**
- When providing number values to css functions use a number type rather than a string type wherever possible eg use `width={32}` rather than `width="32px"`
  ||||||| parent of f83f49c (SW-111262 Add Prompt Inspector)
