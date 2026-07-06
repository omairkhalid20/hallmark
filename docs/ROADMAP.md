# Roadmap

Hallmark is one product built in layers. Three are shipped; two are next. Everything
above and below the engine stands on it — the visual editor compiles *down* to
`hallmark.yml`, and the dashboard aggregates the receipts `check` already produces.

```
AUTHOR   visual editor (Hallmark Studio)              ✔ v1 shipped
POLICY   one spec: stages, gates, cost, context       ✔ shipped
ENFORCE  compile into every coding agent, any stack   ✔ shipped
PROVE    tamper-evident receipt per change            ✔ shipped
SEE      dashboard: adoption, pass-rates, cost        ← next
```

## Shipped — v0.1 (policy v2)

- **CLI** — `hallmark init | compile | check`. TypeScript, ESM, Node ≥ 20, one runtime dependency (`yaml`).
- **Lifecycle stages** — ordered stages (build → test → review → deploy) with plain-English `when` triggers.
- **Gates as plain-English rules** — each gate is a one-line `rule` bound to one of:
  - `verify: <command>` — deterministic, passes on exit 0
  - `review: true` — an independent reviewer (model or human)
  - `manual: true` — a human sign-off
- **Path-scoped gates** — `paths: ["src/**"]` runs a gate only when matching files change; otherwise it's `skipped`. Lightweight by default, heavyweight on demand.
- **Compile targets** — AGENTS.md, CLAUDE.md, `.cursor/rules/hallmark.mdc`, `.github/copilot-instructions.md`.
- **Receipts** — tamper-evident (`integrity_sha256`), stage-grouped output, `receipt/0.2` schema. `check` exits non-zero unless a change earns a passing stamp, so one line gates CI.
- **Cross-model reviewer protocol** — wire any coding-agent CLI as a reviewer; point it at a different model for an independent pass.
- **Any stack** — gates are shell commands (`pytest`, `go test`, `mvn verify`, …).
- **Hallmark Studio** (`hallmark studio`) — a local, zero-dependency visual editor: a numbered lifecycle view with a slide-over gate editor, a stack-aware gate library, intent-based authoring ("Automatically / By a reviewer / By a person"), a "test this gate" dry-run, a live in-browser receipt, and one-step Save. Reads and writes the same `hallmark.yml`.
- **Dogfooded** — Hallmark enforces its own `hallmark.yml`; CI runs `hallmark check` on every PR.
- **Back-compat** — v1 flat `dod` policies still work.

## Next

### Author layer — richer authoring in Studio
Studio v1 ships. Next: Gherkin/BDD-style gate authoring, drag-to-reorder with full
keyboard support, and inline validation as you type — building on the board that exists.

### See layer — a receipts dashboard
Aggregate receipts across repos and teams into adoption, pass-rate, cost, and tracing
views — so managers can see how effectively agents are being used, without surveilling
individuals.

### Smaller near-term items
- More compile emitters: Windsurf, Gemini CLI, Cline, opencode.
- Signed receipts (cryptographic attestation on top of the integrity hash).
- A "Verified by Hallmark" status for pull requests.
- A gate-template library (security, accessibility, performance).
- `npm publish` so `npm i -g hallmark-ci` works out of the box.

## Principles that won't change

- Humans are the orchestrators. Agents draft; people decide and own the merge.
- Enforcement over suggestion. Proof over trust. `No receipt, no merge.`
- Cross-tool and file-native. Never a wrapper, never your keys, never lock-in.
- Lightweight by default, heavyweight on demand.
