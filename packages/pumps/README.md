# Clicable

Shared UI components and utilities.

## Hooks

- `useFreezableValue(value, frozen)` – returns the last unfrozen value while `frozen` is true; when `frozen` is false it updates to and returns the latest `value`. Handy to pause UI updates during transitions.

## Vite plugins

- `preloadFontsPlugin()` – injects <link rel="preload" as="font"> tags for all fonts under `packages/clicable/fonts` and ensures they are available in dev and build outputs.

Usage in a Vite config:

```
// eslint-disable-next-line @nx/enforce-module-boundaries
import { preloadFontsPlugin } from '../../packages/clicable/src/plugins/index.ts'

plugins: [
  preloadFontsPlugin(),
  // ...other plugins
]
```
