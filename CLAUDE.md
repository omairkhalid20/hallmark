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

### Lifecycle
Ship through these stages. Satisfy each gate before moving on — Hallmark verifies them and will not issue a receipt if a blocking gate fails.

#### Build — _on every change_
- **The project type-checks with no errors** — verified by `npm run typecheck`

#### Test — _before merge_
- **Tests pass** — verified by `npm test`
- **No API keys, tokens, or passwords are introduced** — verified by `node scripts/no-secrets.mjs`

#### Review — _before merge_
- **The change matches the stated task and is easy to review** — independent review _(warn)_
- **No dead code, unrelated churn, or hallucinated APIs** — independent review _(warn)_
- **User-facing changes update the README or docs** _(when the change touches the CLI or core)_ — independent review _(warn)_

### Shared context

#### docs/conventions.md

Prefer small, composable functions over clever abstractions. When a change touches
behavior a user can see, update the docs in the same change. Error messages are for
humans: say what went wrong and what to do next.

### Cost
- Keep each change under $5.00. Reach for the cheapest model that does the job well.
<!-- hallmark:end -->
