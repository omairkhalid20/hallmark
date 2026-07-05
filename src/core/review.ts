import { spawnSync } from 'node:child_process';
import type { Policy, NormGate, GateResult, Verdict } from '../types';

// Grade a `review` gate. If the team wired a reviewer (any coding-agent CLI), delegate
// to it; otherwise hold the gate for a human — the safe default (never a false pass).
export function runReviewer(policy: Policy, gate: NormGate, diff: string): GateResult {
  const base = { stage: gate.stage, id: gate.id, rule: gate.rule, kind: 'review' as const, severity: gate.severity };

  const cmd = policy.review?.command;
  if (!cmd || policy.review?.enabled === false) {
    return { ...base, verdict: 'needs-human', detail: 'no reviewer configured — needs human sign-off' };
  }

  const payload = JSON.stringify({
    gate: { id: gate.id, rule: gate.rule, given: gate.given },
    model: policy.review?.model,
    diff,
  });

  const r = spawnSync(cmd, { shell: true, input: payload, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });

  if (r.status !== 0) {
    return { ...base, verdict: 'needs-human', detail: `reviewer exited ${r.status}: ${(r.stderr || '').trim().slice(0, 160)}` };
  }

  try {
    const out = JSON.parse(r.stdout.trim()) as { verdict?: string; detail?: string };
    const verdict: Verdict =
      out.verdict === 'pass' ? 'pass'
      : out.verdict === 'fail' ? (gate.severity === 'warn' ? 'warn' : 'fail')
      : 'needs-human';
    return { ...base, verdict, detail: out.detail };
  } catch {
    return { ...base, verdict: 'needs-human', detail: 'reviewer returned output that was not JSON' };
  }
}
