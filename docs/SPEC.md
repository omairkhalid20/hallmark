# Hallmark Spec

Two artifacts define Hallmark: the **policy** (`hallmark.yml`) and the **receipt** (`.hallmark/receipts/*.json`). Both are plain, human-readable, git-friendly text.

- Policy schema version: **2** (stages). Version **1** (a flat `dod` list) is still supported.
- Receipt schema version: **receipt/0.2**

---

## 1. The policy — `hallmark.yml`

One file at the repo root. It describes your **lifecycle in plain English** and how each stage is enforced.

```yaml
version: 2
team: acme-payments            # optional — stamped onto every receipt

principles:                    # optional — house rules the agent holds while working
  - Humans orchestrate; agents draft.

conventions:                   # optional — concrete stack/style/hard rules
  - TypeScript, ESM, Node >= 20.

stages:                        # the lifecycle, in order
  - id: build
    when: on every change      # plain-English trigger (documentation for humans + agents)
    gates:
      - rule: The project compiles         # the requirement, in one sentence (the source of truth)
        verify: npm run build               # deterministic: passes on exit 0

  - id: test
    when: before merge
    gates:
      - rule: Tests pass
        verify: npm test
      - rule: Diff coverage is at least 80%
        verify: npm run coverage:check

  - id: review
    when: before merge
    gates:
      - rule: Payments changes get an independent security review
        given: the change touches payments      # human-readable scope
        paths: ["src/payments/**"]              # machine scope: gate only runs if these change
        review: true                            # semantic: reviewer model or human
      - rule: No secrets are introduced
        verify: node scripts/no-secrets.mjs

  - id: deploy
    when: on merge to main
    gates:
      - rule: A human approved the release
        manual: true                            # recorded as needs-human until a person signs off

cost:                          # optional — per-change spend limits (block gate)
  max_usd_per_change: 5.00
  max_tokens_per_change: 400000

context:                       # optional — shared context distributed to agents
  include:
    - docs/conventions.md      # inlined into the compiled agent config
  mcp: []

compile:                       # optional — which agent configs to write (defaults shown)
  agents_md: true              # AGENTS.md  (the cross-tool standard)
  claude: true                 # CLAUDE.md
  cursor: true                 # .cursor/rules/hallmark.mdc
  copilot: false               # .github/copilot-instructions.md
```

### Stage fields

| Field | Meaning |
|---|---|
| `id` | Stage name (build, test, review, deploy…). Used with `hallmark check --stage <id>`. |
| `when` | Plain-English trigger. Documentation for humans and agents; not executed. |
| `gates` | One or more gates (below). |

### Gate fields

| Field | Meaning |
|---|---|
| `rule` | **Required.** The requirement as one sentence. This is the source of truth — it's shown to the agent and printed on the receipt. |
| `verify` | A shell command. The gate passes on exit 0. Deterministic. |
| `review` | `true` → graded by the configured reviewer, else held for a human. |
| `manual` | `true` → always `needs-human` until a person signs off. |
| `given` | Optional plain-English scope, shown to the agent (e.g. "the change touches payments"). |
| `paths` | Optional globs. The gate **only runs when the change touches matching files**; otherwise it's `skipped`. |
| `severity` | `block` (default) fails the receipt; `warn` is advisory. |
| `id` | Optional stable id; derived from `rule` if omitted. |

A gate is exactly one **kind**: `verify` (deterministic), `review` (semantic), or `manual` (human). If none is given, it's treated as `manual`.

### Path scoping

`paths` supports `**` (across directories), `*` (within a segment), `?` (one char), and a leading `!` to exclude. A gate applies if **any** changed file matches. When Hallmark can't determine the changed files (e.g. outside a git repo), scoped gates run rather than silently skip. This is how a policy stays *lightweight by default, heavyweight on demand*.

### v1 compatibility

A version-1 policy using a flat `dod:` list still works — it's normalized to a single `done` stage. `check:` maps to `verify`, `review: true` maps to a review gate. Prefer `stages` for new policies.

---

## 2. The reviewer protocol

A reviewer is any executable. Hallmark runs `review.command` once per `review` gate.

**Input (stdin, JSON):**
```json
{ "gate": { "id": "security-review", "rule": "…", "given": "…" }, "diff": "<unified diff>", "model": "cross" }
```

**Output (stdout, JSON):**
```json
{ "verdict": "pass" | "fail" | "needs-human", "detail": "one sentence" }
```

Any non-zero exit, missing command, or non-JSON output resolves to `needs-human` — Hallmark fails safe toward human judgment, never toward a false pass. Point `model` at a different model than the author used and the gate becomes an independent **cross-model** review. See `scripts/review.example.sh`.

---

## 3. The receipt

Written to `.hallmark/receipts/<id>.json` and printed as a stage-grouped summary. The receipt is the hallmark: proof a specific change was tested against a specific policy version.

```json
{
  "hallmark": "receipt/0.2",
  "id": "9f2a1c4e7b",
  "created_at": "2026-07-06T12:00:00.000Z",
  "policy_version": 2,
  "team": "acme-payments",
  "change": { "ref": "HEAD", "diff_sha256": "…", "files": 3 },
  "results": [
    { "stage": "build",  "id": "the-project-compiles", "rule": "The project compiles", "kind": "verify", "severity": "block", "verdict": "pass" },
    { "stage": "review", "id": "payments-changes-get-an-independent-security-review", "rule": "…", "kind": "review", "severity": "block", "verdict": "skipped", "detail": "change does not touch scoped paths" }
  ],
  "verdict": "pass",
  "integrity_sha256": "…"
}
```

### Verdict rules

Only `block` gates decide the overall verdict (`warn` and `skipped` never block):

- any blocking gate `fail` → receipt **`fail`**
- else any blocking gate `needs-human` → receipt **`needs-human`**
- else → receipt **`pass`** (a stamp is issued)

`integrity_sha256` is a SHA-256 over the receipt body (every field except the hash). It ties the stamp to this exact change and set of results — tamper-evidence today, a hook for signed attestations tomorrow.

### Exit codes

`hallmark check` exits `0` only on a `pass`; `needs-human` and `fail` exit `1`. That is what lets a single line gate a CI merge.

---

## 4. Commands

| Command | What it does |
|---|---|
| `hallmark init` | Write a starter `hallmark.yml`. |
| `hallmark studio` | Open the local visual editor (`--port`, `--dir`, `--no-open`). |
| `hallmark compile` | Write the policy into AGENTS.md / CLAUDE.md / `.cursor/rules` / Copilot. |
| `hallmark check` | Run the lifecycle on the current change and issue a receipt. |

`check` options: `--base <ref>` (diff base, default HEAD), `--staged` (staged changes only), `--stage <id>` (run one stage), `--cost <usd>` (report spend for the cost gate), `--json` (machine-readable receipt).
