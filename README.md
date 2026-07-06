<h1 align="center">Hallmark</h1>

<p align="center">
  <b>Git-native quality gates for AI-written code.</b><br/>
  Define your team's software lifecycle once, in plain English — enforce it inside every coding agent,<br/>and stamp each change with a verifiable receipt.
</p>

<p align="center">
  <code>npm i -g hallmark-ci</code> &nbsp;·&nbsp; MIT &nbsp;·&nbsp; Node ≥ 20 &nbsp;·&nbsp; works with Claude Code · Cursor · Codex · Copilot
</p>

---

> **A hallmark** _(n.)_ — the stamp an assay office strikes into gold to certify it meets the standard. Since 1300, proof that something was tested and passed.

## The big picture

Software teams got a 10× code generator overnight — and no shared way to say what "good" means, or to prove a change met it. Every developer writes their own `CLAUDE.md`. Every agent follows different rules. Reviewers drown in plausible-looking AI diffs. Managers can't see any of it. The bottleneck stopped being *writing* code and became **trusting** it.

The SDLC gave teams a shared language for shipping software when humans wrote the code. **Hallmark is that shared language for when agents write it** — one policy that governs whatever coding agent each developer uses, enforces your Definition of Done as gates, and stamps every change with proof. Humans stay the orchestrators; the machine earns the stamp.

### The gap we're filling

```mermaid
quadrantChart
    title The agentic-dev tooling landscape — and the empty corner
    x-axis "Build new apps" --> "Govern the agents you use"
    y-axis "Single dev / flat rules" --> "Team lifecycle + proof"
    quadrant-1 "Hallmark (the gap)"
    quadrant-2 "Observe only"
    quadrant-3 "App builders"
    quadrant-4 "Rules / locked"
    "Flowise, Langflow, Dify": [0.2, 0.16]
    "n8n, CrewAI": [0.32, 0.30]
    "DX, Faros, Jellyfish": [0.24, 0.8]
    "AGENTS.md, Ruler": [0.7, 0.22]
    "GitHub Agent HQ": [0.82, 0.52]
    "Hallmark": [0.8, 0.85]
```

Everyone else builds apps, syncs flat rule-files, or just observes usage. **Nobody lets a team define its lifecycle once and have it govern the coding agents developers already use** — cross-tool, enforced, with proof. That empty top-right corner is Hallmark.

### One standard, five layers

```mermaid
flowchart TB
    A["AUTHOR — define in plain-English &amp; BDD, visual flow (EM, Dev, QA)"]:::next
    P["POLICY — one spec: stages, gates, cost, context"]:::done
    E["ENFORCE — compile into every coding agent, on any stack"]:::done
    R["PROVE — tamper-evident receipt per change"]:::done
    S["SEE — dashboard: adoption, pass-rates, cost, tracing"]:::next
    A --> P --> E --> R --> S
    classDef done fill:#0F6E56,color:#ffffff,stroke:#0F6E56;
    classDef next fill:#eeeeee,color:#333333,stroke:#999999,stroke-dasharray:5;
```

**Policy → Enforce → Prove ship today.** The Author layer (a visual + BDD editor) and the See layer (a receipts dashboard for managers) are next — and both stand on the engine that already works: the visual editor compiles *down* to the same `hallmark.yml`, and the dashboard aggregates the receipts `check` already produces.

## How it works

```
  Define ──▶ Compile ──▶ Build ──▶ Gate ──▶ Receipt
 policy      into every   dev works  stage       proof on
 (one file)  coding agent  as normal  gates       the change
     ▲                                              │
     └──────────── every change runs the loop ◀─────┘
```

## Quickstart

```bash
npm i -g hallmark-ci

hallmark init        # create hallmark.yml
# …describe your build/test/review stages in plain English…

hallmark compile     # write the policy into AGENTS.md, CLAUDE.md, .cursor/rules …
hallmark check       # run the lifecycle on your change → get a receipt

hallmark studio      # prefer clicking? open the visual editor
```

Your `hallmark.yml` describes the lifecycle in plain English — any stack:

```yaml
stages:
  - id: test
    when: before merge
    gates:
      - rule: Tests pass
        verify: pytest -q                  # just a command — Python, Go, Java, anything
  - id: review
    when: before merge
    gates:
      - rule: Payments changes get a security review
        paths: ["src/payments/**"]         # only runs when those files change
        review: true                       # an independent model, or a human
```

`hallmark check` runs it and issues a receipt (a docs-only change here, so the scoped gate skips):

```
Hallmark · acme-payments · policy v2
──────────────────────────────────────────────────────────
  ▸ build
    [PASS ] The project compiles
  ▸ test
    [PASS ] Tests pass
  ▸ review
    [SKIP ] Payments changes get a security review
    [HUMAN] An independent model reviews the change
            ↳ no reviewer configured — needs human sign-off
  ▸ budget
    [WARN ] Change stays within budget
──────────────────────────────────────────────────────────
  HELD: needs human sign-off
  integrity 9f2a1c4e7b3d8a01…  ·  2 file(s)
```

Wire a coding-agent CLI as an independent reviewer and the `HUMAN` gate grades itself — optionally with a **different model** than the author used, for a real cross-model pass. See [`scripts/review.example.sh`](scripts/review.example.sh).

## Visual editor

Don't want to hand-write YAML? Run `hallmark studio` — a **local, zero-dependency web app** (no cloud, no login, no build step) that reads and writes your `hallmark.yml`:

- A **numbered lifecycle** — stages laid out top-to-bottom, gates as clean rows you add from a **library** of ready-made checks (auto-detected for your stack).
- Gates authored by **intent**, not jargon: *"How is this checked? → Automatically / By a reviewer / By a person."*
- A **slide-over editor** — click any gate to edit it without cluttering the view.
- **Test this gate** — dry-run a command and watch it go green/red before you commit to it.
- **Run check** — see a live, stage-grouped **receipt** right in the browser.
- **Save** writes `hallmark.yml` and your agent config in one step; view the exact file anytime.

It's the approachable front door for an EM, developer, or QA — everything compiles down to the same file the CLI runs.

## What it is / what it isn't

| ✅ Hallmark is | ❌ Hallmark is not |
|---|---|
| One portable policy: lifecycle stages, gates, cost cap, shared context | Another coding agent — it doesn't write code |
| A compiler into AGENTS.md / CLAUDE.md / `.cursor/rules` / Copilot | A wrapper or proxy — it never holds your keys or your model |
| Gates + tamper-evident receipts you can gate CI on | A project/task manager or an IDE |
| Model- and tool-agnostic, file-native, MIT | A manager's dashboard that ranks developers |

Hallmark is **dev-first**: the receipt protects *you* ("proof my change cleared the bar"), and the compiled config saves *you* from re-explaining conventions every session. Team consistency is a byproduct of a tool developers actually want — never surveillance.

## Supported agents & stacks

Compiles to **AGENTS.md** (the cross-tool standard), **CLAUDE.md**, **`.cursor/rules`**, and **`.github/copilot-instructions.md`**. Gates are ordinary shell commands, so any stack works — `pytest`, `go test`, `mvn verify`, `cargo test`, `./gradlew check`. Windsurf, Gemini CLI, and Cline emitters are good first PRs — see [CONTRIBUTING](CONTRIBUTING.md).

## In CI

```yaml
- run: npx hallmark-ci check --base "origin/${{ github.base_ref }}"
```

Exits non-zero unless the change earns a passing stamp — one line to gate a merge. Full workflow in [`.github/workflows/hallmark.yml`](.github/workflows/hallmark.yml).

## Status — what's built

**Shipped (v0.1 · policy v2):**
- `hallmark init | compile | check | studio` CLI — TypeScript, ESM, one runtime dependency
- **Hallmark Studio** — a local visual editor (`hallmark studio`): a numbered lifecycle view, gate library, slide-over editor, "test this gate," and a live in-browser receipt
- Lifecycle **stages** with plain-English gates: `verify` (command) · `review` (model/human) · `manual` (sign-off)
- **Path-scoped gates** — heavy checks fire only when relevant files change
- Compiles into **AGENTS.md · CLAUDE.md · .cursor/rules** (Copilot optional)
- **Receipts** — tamper-evident proof per change, stage-grouped output, CI-gating exit codes
- Pluggable **cross-model reviewer** protocol
- GitHub Actions workflow · dogfoods its own `hallmark.yml`

**Next:** the See layer (receipts → team dashboard), BDD/Gherkin authoring inside Studio, more emitters, and signed receipts. Full detail in [docs/ROADMAP.md](docs/ROADMAP.md).

## Docs

- [**Manifesto**](docs/MANIFESTO.md) — why the pipeline became a loop, and what a hallmark is
- [**Spec**](docs/SPEC.md) — the `hallmark.yml` schema, the reviewer protocol, and the receipt format
- [**Roadmap**](docs/ROADMAP.md) — what's shipped and where this is going

## License

MIT © 2026 Umair Khalid. Built for the developers who still want to own the merge.
