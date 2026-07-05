// The Hallmark policy — one file, `hallmark.yml`, that defines a team's software
// lifecycle in plain English and how each stage is enforced across every coding agent.

export interface Policy {
  /** Policy schema version (2 = stages; 1 = flat dod, still supported). */
  version: number;
  /** Team or project name, stamped onto every receipt. */
  team?: string;
  /** House rules the agent holds while working. */
  principles?: string[];
  /** Concrete conventions (stack, style, hard constraints). */
  conventions?: string[];
  /** v2 — the lifecycle: ordered stages, each with gates. */
  stages?: Stage[];
  /** v1 — a flat Definition of Done. Still supported; normalized to one stage. */
  dod?: DodItem[];
  /** How `review` gates are graded. */
  review?: ReviewConfig;
  /** Per-change spend limits. */
  cost?: CostPolicy;
  /** Shared context and MCP servers distributed to agents. */
  context?: ContextConfig;
  /** Which coding-agent config files `hallmark compile` writes. */
  compile?: CompileTargets;
}

/** A phase of the lifecycle — e.g. build, test, review, deploy. */
export interface Stage {
  id: string;
  /** Plain-English trigger, e.g. "on every change", "before merge", "on merge to main". */
  when?: string;
  gates: Gate[];
}

/** One requirement, written in near-English, bound to a way of checking it. */
export interface Gate {
  /** Optional stable id; derived from `rule` if omitted. */
  id?: string;
  /** The requirement, as a one-line sentence. This is the source of truth. */
  rule: string;
  /** Optional plain-English scope, e.g. "the change touches payments". */
  given?: string;
  /** Optional path globs; the gate only runs when the change touches them. */
  paths?: string[];
  /** Deterministic check: a shell command that passes on exit 0. */
  verify?: string;
  /** Semantic check: an independent reviewer (model or human). */
  review?: boolean;
  /** Human sign-off: recorded as needs-human until a person attests. */
  manual?: boolean;
  /** `block` (default) fails the receipt; `warn` is advisory. */
  severity?: Severity;
}

/** v1 legacy item. */
export interface DodItem {
  id: string;
  description: string;
  check?: string;
  review?: boolean;
  severity?: Severity;
}

export interface ReviewConfig {
  enabled?: boolean;
  /** External reviewer command: reads {gate, diff, model} JSON on stdin, returns {verdict, detail} JSON. */
  command?: string;
  /** Set to a different model than the author's for an independent cross-model pass. */
  model?: string;
}

export interface CostPolicy {
  max_usd_per_change?: number;
  max_tokens_per_change?: number;
}

export interface ContextConfig {
  include?: string[];
  mcp?: McpServer[];
}

export interface McpServer {
  name: string;
  note?: string;
}

export interface CompileTargets {
  agents_md?: boolean;
  claude?: boolean;
  cursor?: boolean;
  copilot?: boolean;
}

export type Severity = 'block' | 'warn';
export type GateKind = 'verify' | 'review' | 'manual';
export type Verdict = 'pass' | 'fail' | 'needs-human' | 'warn' | 'skipped';

/** A gate after normalization — v1 and v2 policies both reduce to these. */
export interface NormGate {
  id: string;
  rule: string;
  given?: string;
  paths?: string[];
  kind: GateKind;
  verify?: string;
  severity: Severity;
  stage: string;
}

export interface NormStage {
  id: string;
  when?: string;
  gates: NormGate[];
}

export interface GateResult {
  stage: string;
  id: string;
  rule: string;
  kind: GateKind | 'cost';
  severity: Severity;
  verdict: Verdict;
  detail?: string;
}

export interface ChangeRef {
  ref?: string;
  diff_sha256?: string;
  files?: number;
}

/** The proof-of-work artifact: certifies a change met the policy. */
export interface Receipt {
  hallmark: string;
  id: string;
  created_at: string;
  policy_version: number;
  team?: string;
  change: ChangeRef;
  results: GateResult[];
  cost?: { usd?: number; tokens?: number; cap_usd?: number };
  verdict: 'pass' | 'fail' | 'needs-human';
  integrity_sha256: string;
}
