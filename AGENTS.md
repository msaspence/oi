# Agent Defaults

- For all Nx commands in this workspace, use `pnpm nx:agent ...` instead of raw `nx ...`.
- Reason: Nx plugin isolation hangs in the Codex sandbox unless `NX_ISOLATE_PLUGINS=false` (set by `nx:agent`).
