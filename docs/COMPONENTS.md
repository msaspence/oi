# Component Authoring Guide (AI Agents)

This document defines how AI agents should design, implement, and verify React components in this monorepo, based on patterns used in `@msaspence/pumps` and `@msaspence/kicks`.

## Scope

- `@msaspence/pumps`: core design-system and application UI primitives.
- `@msaspence/kicks`: chat-focused UI composed from `@msaspence/pumps` + domain-specific behavior.

Use this guide for all new component work and when refactoring existing components.

## Core Principles

1. Build composable primitives first, then assemble product features from them.
2. Keep behavior explicit and typed; avoid implicit side effects.
3. Prefer design-token-driven styling and variant APIs over one-off CSS.
4. Preserve accessibility and keyboard behavior as first-class requirements.
5. Verify each component with stories and tests (especially interaction-heavy components).

## Existing Architecture Patterns

- `pumps` provides reusable controls, display primitives, layouts, state indicators, form wrappers, and hooks.
- `kicks` composes those primitives into chat UX: conversation streams, branching messages, prompt input, tool status blocks.
- Many components wrap Radix primitives (`Dialog`, `Tooltip`, `Tabs`, etc.) and keep `data-slot`/`data-component` hooks for styling and tests.
- Compound APIs are common (`Dialog*`, `Sheet*`, `InputGroup*`, `Message*`).

## Required Coding Standards

### TypeScript and React

- Use strict, explicit prop types.
- Prefer:
  - `ComponentProps<'div'>` or `ComponentProps<typeof Primitive>` for wrappers.
  - `Omit<...>` when redefining controlled props (for example custom `onChange` signatures).
- Export a named `...Props` type for every component.
- Use `forwardRef` when wrapping focusable/DOM-backed controls.
- Set `Component.displayName` for forwarded or memoized components.
- Keep components function-based and side effects inside hooks with cleanup.

### Styling and Design System

- Use `@msaspence/styled-system/css` helpers:
  - `css(...)` for single-style blocks.
  - `cva(...)` for variant-driven components.
  - `cx(...)` to merge generated classes with `className`.
- Use design tokens (`background`, `border`, `muted-foreground`, etc.), not hardcoded values unless unavoidable.
- Use longhand Panda properties (`paddingX`, `marginTop`, `backgroundColor`) instead of shorthand aliases (`px`, `mt`, `bg`).
- Keep style property order lint-compliant (repo enforces sorted Panda style keys).
- Prefer variant APIs (`size`, `variant`, `state`) over ad hoc boolean styling.

### Accessibility and Semantics

- Preserve primitive semantics when wrapping Radix/HTML elements.
- Provide accessible names for icon-only actions (`aria-label`).
- Ensure keyboard behavior is supported for interactive controls.
- Use appropriate roles where needed (for example conversation log container uses `role="log"`).
- Keep focus-visible styling and disabled/error states explicit.

### Observability Hooks for UI

- Add stable `data-slot` attributes to key structural parts.
- Add `data-component` where parent-child behavior depends on querying descendants.
- Do not remove existing `data-slot`/`data-component` contracts without updating dependents/tests.

## Component Design Patterns to Follow

### 1) Primitive wrapper pattern

Used heavily in `pumps`:

- Wrap external primitive.
- Pass through props.
- Add styling + `data-slot`.
- Keep API surface minimal.

Good examples:

- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/display/Dialog/DialogRoot.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/display/Tooltip/TooltipContent.tsx`

### 2) Variant-based component API

For reusable controls, encode visual states in `cva` variants (`size`, `variant`, `focused`, etc.) instead of conditional class string branching.

Good examples:

- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/controls/Button/Button.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/controls/Input/Input.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/conversations/Messages/Message.tsx`

### 3) Compound component API

Expose related building blocks together for layout flexibility while keeping consistent semantics.

Good examples:

- Dialog family (`Dialog`, `DialogContent`, `DialogTrigger`, ...)
- Message family in kicks (`Message`, `MessageContent`, `MessageActions`, ...)

### 4) Local-or-provider controlled state

For advanced components, allow local state by default but support lifted state through context/provider.

Good example:

- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/prompt/PromptInput/PromptInput.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/prompt/PromptInput/PromptInputProvider.tsx`

### 5) Defensive effect cleanup

Always release external resources (event listeners, object URLs, observers, intervals).

Good examples:

- Blob URL revocation in prompt attachments.
- Observer/listener teardown in conversation scroll hooks.

## Testing and Story Standards

### Stories

- Add or update Storybook stories for each new component/variant/state.
- Use `Meta` + `StoryObj` (`satisfies Meta<typeof Component>`) for typed stories.
- Prefer realistic interaction states in stories (loading, disabled, error, open/closed).
- For cross-package stories in `kicks`, use `@msaspence/pumps/storybook` helpers where appropriate.

### Unit tests

- Add tests for behavior-heavy components (interaction, keyboard, controlled/uncontrolled paths, conditional rendering).
- Use Testing Library + `userEvent`.
- Assert via accessible queries first (`getByRole`, labels, visible text).
- Keep deterministic assertions (`expect.assertions(...)` is common in this repo).
- Test `data-slot` contracts only when structural hooks are part of behavior.

Note: `pumps` currently has broad unit test coverage. `kicks` is currently story-heavy with little/no unit coverage; new `kicks` behavior should include tests going forward.

## File and Export Conventions

- Place components in domain folders (for example `controls/Button`, `conversations/Messages`).
- Use `index.ts` re-export barrels per component group.
- Ensure package root `src/index.ts` exports new public APIs.
- Keep component names PascalCase and prop types `ComponentNameProps`.

## Agent Workflow for New Components

1. Choose the target package:
   - `pumps` for reusable primitives.
   - `kicks` for chat/domain composition.
2. Start from an existing nearest-neighbor component and mirror its structure.
3. Implement with typed props + tokenized styles + `data-slot` hooks.
4. Add/extend stories for main variants and edge states.
5. Add tests for interactions and state transitions.
6. Export from local and package-level `index.ts` files.
7. Run verification commands and fix lint/type/test issues.

## Verification Checklist (Required)

Before considering component work complete:

- [ ] Lint passes for updated files/packages.
- [ ] Typecheck passes.
- [ ] Tests pass (or new tests added if behavior changed).
- [ ] Stories compile and cover the new states.
- [ ] Accessibility semantics checked (labels, keyboard, roles, focus).
- [ ] `data-slot`/`data-component` hooks present and consistent.
- [ ] No leaked resources from effects (listeners, observers, blob URLs).

## Practical Do/Don’t

Do:

- Compose from existing primitives (`Button`, `InputGroup`, `Tooltip`, etc.).
- Keep APIs narrow and predictable.
- Use `cva` when variants are part of public API.
- Preserve controlled/uncontrolled flexibility when component type warrants it.

Don’t:

- Introduce bespoke styling systems outside Panda/styled-system helpers.
- Hardcode colors/spacing that should be tokenized.
- Remove testable hooks (`data-slot`, `data-component`) casually.
- Ship behavior-heavy `kicks` components without tests.

## Reference Files

- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/controls/Button/Button.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/controls/Input/Input.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/forms/Field.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/display/Tooltip/Tooltip.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/pumps/src/display/Dialog/DialogContent.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/conversations/Conversation/Conversation.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/conversations/Messages/Message.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/prompt/PromptInput/PromptInput.tsx`
- `/Users/msaspence/Projects/worktree/main/packages/kicks/src/prompt/PromptInput/PromptInputProvider.tsx`
- `/Users/msaspence/Projects/worktree/main/eslint.config.js`
