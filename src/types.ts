// The Hallmark policy — one file, `hallmark.yml`, that defines what "done" means
// for a team and how it is enforced across every coding agent.

export interface Policy {
  /** Policy schema version. */
  version: number;
  /** Team or project name, stamped onto every receipt. */
  team?: string;
  /** House rules the agent should hold in mind while working. */
  principles?: string[];
  /** Concrete conventions (stack, style, hard constraints). */
  conventions?: string[];
  /** The Definition of Done — the gates every change must clear. */
  dod: DodItem[];
  /** How semantic `review: true` items are graded. */
  review?: ReviewConfig;
  /** Spend limits for a single change. */
  cost?: CostPolicy;
  /** Shared context and MCP servers to distribute to agents. */
  context?: ContextConfig;
  /** Which coding-agent config files `hallmark compile` writes. */
  compile?: CompileTargets;
}

export interface DodItem {
  /** Stable, unique identifier (shown on the receipt). */
  id: string;
  /** Human-readable statement of the requirement. */
  description: string;
  /** Shell command; the item passes if it exits 0. Deterministic. */
  check?: string;
  /** Requires a semantic pass (a reviewer model, or a human). */
  review?: boolean;
  /** `block` (default) fails the receipt; `warn` is advisory. */
  severity?: Severity;
}

export interface ReviewConfig {
  enabled?: boolean;
  /** External reviewer command: reads {item, diff, model} JSON on stdin, returns {verdict, detail} JSON. */
  command?: string;
  /** Informational hint; set to a different model than the author for an independent cross-model pass. */
  model?: string;
}

export interface CostPolicy {
  max_usd_per_change?: number;
  max_tokens_per_change?: number;
}

export interface ContextConfig {
  /** Files whose contents are inlined into the compiled agent config. */
  include?: string[];
  /** MCP servers the team standardizes on. */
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
export type Verdict = 'pass' | 'fail' | 'needs-human' | 'warn';

export interface GateResult {
  id: string;
  description: string;
  kind: 'check' | 'review' | 'cost';
  severity: Severity;
  verdict: Verdict;
  detail?: string;
}

/** The proof-of-work artifact. A hallmark: certifies a change met the standard. */
export interface Receipt {
  /** Receipt schema version. */
  hallmark: string;
  id: string;
  created_at: string;
  policy_version: number;
  team?: string;
  change: ChangeRef;
  results: GateResult[];
  cost?: { usd?: number; tokens?: number; cap_usd?: number };
  verdict: 'pass' | 'fail' | 'needs-human';
  /** SHA-256 over the receipt body — tamper-evidence tying the stamp to this exact change. */
  integrity_sha256: string;
}

export interface ChangeRef {
  ref?: string;
  diff_sha256?: string;
  files?: number;
}
