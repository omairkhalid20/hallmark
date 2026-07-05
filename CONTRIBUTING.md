# Contributing to Hallmark

Hallmark is early and the surface area is small on purpose. Good first contributions:

- **New compile targets** — an emitter for another coding agent (Windsurf, Gemini CLI, Cline, opencode). See `src/core/compile.ts`.
- **Gate types** — new deterministic checks or reviewer adapters. See `src/core/gates/`.
- **Reviewer recipes** — a `scripts/` reviewer for a specific agent CLI.

## Dev setup

```bash
npm install
npm run dev -- init      # run the CLI from source
npm run typecheck
npm test
```

## The bar

We dogfood Hallmark on Hallmark. Before you open a PR, run:

```bash
npm run build
node dist/cli.js check --staged
```

and include the receipt verdict in your PR description. No receipt, no merge — that is the whole point of the project.

## Principles

- Humans orchestrate; agents draft. PRs are owned by a person.
- Lightweight by default. Every dependency and every flag must earn its place.
- Error messages are for humans. Say what went wrong and what to do next.
