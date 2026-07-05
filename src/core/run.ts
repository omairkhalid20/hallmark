import { spawnSync } from 'node:child_process';
import type { NormStage, NormGate, GateResult, Policy } from '../types';
import { appliesTo } from './glob';
import { runReviewer } from './review';

export interface RunContext {
  policy: Policy;
  diff: string;
  /** Changed files, or null when unknown (not a git repo). Null = run every gate. */
  changedFiles: string[] | null;
  /** Run only this stage, if set. */
  only?: string;
}

// Walk the lifecycle: run each gate in each (selected) stage against the change.
export function runStages(stages: NormStage[], ctx: RunContext): GateResult[] {
  const results: GateResult[] = [];
  for (const stage of stages) {
    if (ctx.only && stage.id !== ctx.only) continue;
    for (const gate of stage.gates) results.push(runGate(gate, ctx));
  }
  return results;
}

function runGate(gate: NormGate, ctx: RunContext): GateResult {
  const base = { stage: gate.stage, id: gate.id, rule: gate.rule, kind: gate.kind, severity: gate.severity };

  // Lightweight by default: a path-scoped gate the change doesn't touch is skipped.
  if (gate.paths?.length && ctx.changedFiles && !appliesTo(ctx.changedFiles, gate.paths)) {
    return { ...base, verdict: 'skipped', detail: 'change does not touch scoped paths' };
  }

  if (gate.kind === 'verify' && gate.verify) {
    const r = spawnSync(gate.verify, { shell: true, encoding: 'utf8' });
    const ok = r.status === 0;
    return {
      ...base,
      verdict: ok ? 'pass' : gate.severity === 'warn' ? 'warn' : 'fail',
      detail: ok ? undefined : lastLines(r.stderr || r.stdout || `exit ${r.status}`),
    };
  }

  if (gate.kind === 'review') return runReviewer(ctx.policy, gate, ctx.diff);

  // manual
  return { ...base, verdict: 'needs-human', detail: 'human sign-off required' };
}

function lastLines(s: string, n = 2): string {
  return s.replace(/\r/g, '').trim().split('\n').slice(-n).join(' ').slice(0, 200);
}
