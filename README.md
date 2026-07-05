<h1 align="center">Hallmark</h1>

<p align="center">
  <b>Git-native quality gates for AI-written code.</b><br/>
  Define your team's Definition of Done once — enforce it inside every coding agent,<br/>and stamp each change with a verifiable receipt.
</p>

<p align="center">
  <code>npm i -g hallmark-ci</code> &nbsp;·&nbsp; MIT &nbsp;·&nbsp; Node ≥ 20 &nbsp;·&nbsp; works with Claude Code · Cursor · Codex · Copilot
</p>

---

> **A hallmark** _(n.)_ — the stamp an assay office strikes into gold to certify it meets the standard. Since 1300, proof that something was tested and passed.

Agents made *writing* code cheap and made *trusting* it expensive. PR queues fill with changes that compile and look plausible; reviewers become the first human to ever read them. The bottleneck was never generation — it's **verification**, and every team is rebuilding it by hand: one dev's `CLAUDE.md`, another's `.cursor/rules`, a Slack thread about "our definition of done."

Hallmark is not another agent. It's the **standard** your agents work to, and the **proof** each change met it. Humans stay the orchestrators; the machine earns the stamp.

## How it works

```
  Define ──▶ Compile ──▶ Build ──▶ Gate ──▶ Receipt
 policy      into every   dev works  cross-model  proof on
 (one file)  coding agent  as normal  + cost      the PR
     ▲                                              │
     └──────────── every change runs the loop ◀─────┘
```

You write one `hallmark.yml`. Hallmark compiles it into the config files your agents already read (so they start each session knowing the rules), then verifies finished work against it and issues a receipt. `No receipt, no merge.`

## Quickstart

```bash
npm i -g hallmark-ci

hallmark init        # create hallmark.yml
# …edit it: set your build/test commands and your rules…

hallmark compile     # write the policy into AGENTS.md, CLAUDE.md, .cursor/rules …
hallmark check       # run the gates on your current change → get a receipt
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

`hallmark check` runs it and issues a receipt (a docs-only change, so the scoped gate skips):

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

Wire a coding-agent CLI as an independent reviewer and the `HUMAN` items grade themselves — optionally with a **different model** than the author used, for a real cross-model pass. See [`scripts/review.example.sh`](scripts/review.example.sh).

## What it is / what it isn't

| ✅ Hallmark is | ❌ Hallmark is not |
|---|---|
| One portable policy: lifecycle stages, gates, cost cap, shared context | Another coding agent — it doesn't write code |
| A compiler into AGENTS.md / CLAUDE.md / `.cursor/rules` / Copilot | A wrapper or proxy — it never holds your keys or your model |
| Gates + tamper-evident receipts you can gate CI on | A project/task manager or an IDE |
| Model- and tool-agnostic, file-native, MIT | A manager's dashboard that ranks developers |

Hallmark is **dev-first**: the receipt protects *you* ("proof my change cleared the bar"), and the compiled config saves *you* from re-explaining conventions every session. Team consistency is a byproduct of a tool developers actually want — never surveillance.

## Supported agents

Compiles to **AGENTS.md** (the cross-tool standard), **CLAUDE.md**, **`.cursor/rules`**, and **`.github/copilot-instructions.md`** today. Windsurf, Gemini CLI, Cline, and opencode emitters are good first PRs — see [CONTRIBUTING](CONTRIBUTING.md).

## In CI

```yaml
- run: npx hallmark-ci check --base "origin/${{ github.base_ref }}"
```

Exits non-zero unless the change earns a passing stamp — one line to gate a merge. Full workflow in [`.github/workflows/hallmark.yml`](.github/workflows/hallmark.yml).

## Docs

- [**Manifesto**](docs/MANIFESTO.md) — why the pipeline became a loop, and what a hallmark is
- [**Spec**](docs/SPEC.md) — the `hallmark.yml` schema, the reviewer protocol, and the receipt format

## Roadmap

- **v0 — the gate** *(here)*: policy → compile → check → receipt, cross-tool, CLI-first.
- **v1 — the standard**: `hallmark.yml` as a portable format for team engineering standards; more emitters; signed receipts.
- **v2 — the trust primitive**: "Verified by Hallmark" attestations on PRs; a receipt store; a read-only team view.
- **v3 — the layer everyone bolts onto**: a gate-template marketplace (security, a11y, perf) and a neutral cross-tool governance plane.

## License

MIT © 2026 Umair Khalid. Built for the developers who still want to own the merge.
