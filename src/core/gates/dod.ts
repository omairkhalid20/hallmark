import { spawnSync } from 'node:child_process';
import type { Policy, GateResult } from '../../types';
import { runReviewer } from '../review';

// Evaluate every Definition-of-Done item against the current change.
export function runDodGates(policy: Policy, diff: string): GateResult[] {
  const results: GateResult[] = [];

  for (const item of policy.dod) {
    const severity = item.severity ?? 'block';

    if (item.check) {
      const r = spawnSync(item.check, { shell: true, encoding: 'utf8' });
      const ok = r.status === 0;
      results.push({
        id: item.id,
        description: item.description,
        kind: 'check',
        severity,
        verdict: ok ? 'pass' : severity === 'warn' ? 'warn' : 'fail',
        detail: ok ? undefined : lastLines(r.stderr || r.stdout || `exit ${r.status}`),
      });
    } else if (item.review) {
      results.push(runReviewer(policy, item, diff));
    } else {
      results.push({
        id: item.id,
        description: item.description,
        kind: 'review',
        severity,
        verdict: 'needs-human',
        detail: 'manual attestation required',
      });
    }
  }

  return results;
}

function lastLines(s: string, n = 2): string {
  return s.replace(/\r/g, '').trim().split('\n').slice(-n).join(' ').slice(0, 200);
}
