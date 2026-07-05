<!-- hallmark:start -->
## Team standards (managed by Hallmark)

_Generated from `hallmark.yml`. Do not edit between the hallmark markers — run `hallmark compile` instead._

### Principles
- Humans are the orchestrators. Agents draft; people decide and own the merge.
- Every change ships with a receipt. No receipt, no merge.
- Lightweight by default. A one-line fix must not trigger a ceremony.

### Conventions
- TypeScript, ESM, Node >= 20. No default exports.
- Keep runtime dependencies near zero. Prefer the standard library.
- Public functions carry a one-line intent comment; names say what, comments say why.

### Definition of Done
Before you treat a change as complete, satisfy every item below. Hallmark verifies these and will not issue a receipt if a blocking item fails.

- **typechecks** — The project type-checks with no errors. (verified by `npm run typecheck`)
- **tests** — Tests pass. (verified by `npm test`)
- **no-secrets** — No API keys, tokens, or passwords are introduced. (verified by `node scripts/no-secrets.mjs`)
- **intent-clear** — The change matches the stated task and is easy to review. (reviewed for intent & quality) _(warn)_
- **no-slop** — No dead code, no unrelated churn, no hallucinated or non-existent APIs. (reviewed for intent & quality) _(warn)_
- **docs-updated** — User-facing behavior changes are reflected in the README or docs. (reviewed for intent & quality) _(warn)_

### Shared context

#### docs/conventions.md

Prefer small, composable functions over clever abstractions. When a change touches
behavior a user can see, update the docs in the same change. Error messages are for
humans: say what went wrong and what to do next.

### Cost
- Keep each change under $5.00. Reach for the cheapest model that does the job well.
<!-- hallmark:end -->
