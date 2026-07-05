import type { Policy, GateResult } from '../../types';

// Compare a change's reported spend against the policy budget.
export function runCostGate(policy: Policy, costUsd?: number, tokens?: number): GateResult | null {
  const capUsd = policy.cost?.max_usd_per_change;
  const capTok = policy.cost?.max_tokens_per_change;
  if (capUsd === undefined && capTok === undefined) return null;

  const base = { stage: 'budget', id: 'cost', rule: 'Change stays within budget', kind: 'cost' as const };

  if (costUsd === undefined && tokens === undefined) {
    return { ...base, severity: 'warn', verdict: 'warn', detail: 'no spend reported — pass --cost <usd>' };
  }

  let over = false;
  const parts: string[] = [];
  if (capUsd !== undefined && costUsd !== undefined) {
    if (costUsd > capUsd) over = true;
    parts.push(`$${costUsd.toFixed(2)}/$${capUsd.toFixed(2)}`);
  }
  if (capTok !== undefined && tokens !== undefined) {
    if (tokens > capTok) over = true;
    parts.push(`${tokens}/${capTok} tok`);
  }

  return { ...base, severity: 'block', verdict: over ? 'fail' : 'pass', detail: parts.join(', ') };
}
