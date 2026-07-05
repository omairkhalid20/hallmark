import { spawnSync } from 'node:child_process';
import type { Policy, DodItem, GateResult, Verdict } from '../types';

// Grade a `review: true` item. If the team wired an external reviewer (any coding-agent
// CLI), delegate to it; otherwise hold the item for a human — the safe default.
export function runReviewer(policy: Policy, item: DodItem, diff: string): GateResult {
  const severity = item.severity ?? 'block';
  const base = { id: item.id, description: item.description, kind: 'review' as const, severity };

  const cmd = policy.review?.command;
  if (!cmd || policy.review?.enabled === false) {
    return { ...base, verdict: 'needs-human', detail: 'no reviewer configured — needs human sign-off' };
  }

  const payload = JSON.stringify({
    item: { id: item.id, description: item.description },
    model: policy.review?.model,
    diff,
  });

  const r = spawnSync(cmd, {
    shell: true,
    input: payload,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });

  if (r.status !== 0) {
    return { ...base, verdict: 'needs-human', detail: `reviewer exited ${r.status}: ${(r.stderr || '').trim().slice(0, 160)}` };
  }

  try {
    const out = JSON.parse(r.stdout.trim()) as { verdict?: string; detail?: string };
    const verdict: Verdict =
      out.verdict === 'pass' ? 'pass'
      : out.verdict === 'fail' ? (severity === 'warn' ? 'warn' : 'fail')
      : 'needs-human';
    return { ...base, verdict, detail: out.detail };
  } catch {
    return { ...base, verdict: 'needs-human', detail: 'reviewer returned output that was not JSON' };
  }
}
