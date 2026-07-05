# Hallmark Spec

Two artifacts define Hallmark: the **policy** (`hallmark.yml`) and the **receipt** (`.hallmark/receipts/*.json`). Both are plain, human-readable, git-friendly text. This document is the reference.

- Policy schema version: **1**
- Receipt schema version: **receipt/0.1**

---

## 1. The policy — `hallmark.yml`

One file at the repo root. It is the single source of truth for what "done" means on this team.

```yaml
version: 1                     # required — policy schema version
team: acme-payments            # optional — stamped onto every receipt

principles:                    # optional — house rules the agent holds while working
  - Humans orchestrate; agents draft.

conventions:                   # optional — concrete stack/style/hard rules
  - TypeScript, ESM, Node >= 20.

dod:                           # required — the Definition of Done (>= 1 item)
  - id: tests                  # required — unique, stable identifier
    description: Tests pass.   # required — human-readable requirement
    check: npm test            # a shell command; passes if it exits 0
  - id: intent-clear
    description: The change matches the task and is easy to review.
    review: true               # requires a semantic pass (reviewer model or human)
  - id: docs
    description: Docs updated for user-facing changes.
    review: true
    severity: warn             # `block` (default) fails the receipt; `warn` is advisory

review:                        # optional — how `review: true` items are graded
  enabled: true
  command: ./scripts/review.sh # external reviewer; unset = hold for human sign-off
  model: cross                 # optional hint: use a different model for independence

cost:                          # optional — per-change spend limits (block gate)
  max_usd_per_change: 5.00
  max_tokens_per_change: 400000

context:                       # optional — shared context distributed to agents
  include:
    - docs/conventions.md      # inlined into the compiled agent config
  mcp: []                      # MCP servers the team standardizes on

compile:                       # optional — which agent configs to write (defaults shown)
  agents_md: true              # AGENTS.md  (the cross-tool standard)
  claude: true                 # CLAUDE.md
  cursor: true                 # .cursor/rules/hallmark.mdc
  copilot: false               # .github/copilot-instructions.md
```

### DoD item kinds

| Item has… | Kind | How it is graded | Deterministic? |
|---|---|---|---|
| `check: <cmd>` | `check` | Runs the command; **pass** if exit 0 | ✅ yes |
| `review: true` | `review` | Sent to the reviewer, or held for a human | ⚠️ depends on reviewer |
| neither | `review` | Held as a manual attestation (`needs-human`) | — |

`severity: block` (default) means a non-pass fails the receipt. `severity: warn` records the result but never blocks.

---

## 2. The reviewer protocol

A reviewer is any executable. Hallmark runs `review.command` once per `review: true` item.

**Input (stdin, JSON):**
```json
{ "item": { "id": "intent-clear", "description": "…" }, "diff": "<unified diff>", "model": "cross" }
```

**Output (stdout, JSON):**
```json
{ "verdict": "pass" | "fail" | "needs-human", "detail": "one sentence" }
```

Any non-zero exit, missing command, or non-JSON output resolves to `needs-human` — Hallmark fails safe toward human judgment, never toward a false pass. Point `model` at a different model than the author used and the item becomes an independent **cross-model** review. See `scripts/review.example.sh`.

---

## 3. The receipt

Written to `.hallmark/receipts/<id>.json` and printed as a summary. The receipt is the hallmark: proof a specific change was tested against a specific policy version and what the verdict was.

```json
{
  "hallmark": "receipt/0.1",
  "id": "9f2a1c4e7b",
  "created_at": "2026-07-05T12:00:00.000Z",
  "policy_version": 1,
  "team": "acme-payments",
  "change": { "ref": "HEAD", "diff_sha256": "…", "files": 3 },
  "results": [
    { "id": "tests", "description": "Tests pass.", "kind": "check", "severity": "block", "verdict": "pass" },
    { "id": "intent-clear", "description": "…", "kind": "review", "severity": "block", "verdict": "needs-human", "detail": "no reviewer configured" }
  ],
  "cost": { "usd": 1.20, "cap_usd": 5.0 },
  "verdict": "needs-human",
  "integrity_sha256": "…"
}
```

### Verdict rules

Only `block` items decide the overall verdict:

- any blocking item `fail` → receipt **`fail`**
- else any blocking item `needs-human` → receipt **`needs-human`**
- else → receipt **`pass`** (a stamp is issued)

`integrity_sha256` is a SHA-256 over the receipt body (every field except the hash itself). It ties the stamp to this exact change and set of results — tamper-evidence today, a hook for signed attestations tomorrow.

### Exit codes

`hallmark check` exits `0` only on a `pass`; `needs-human` and `fail` exit `1`. That is what lets a single line gate a CI merge.
