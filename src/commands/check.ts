import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { parseArgs } from '../core/args';
import { loadPolicy } from '../core/policy';
import { runDodGates } from '../core/gates/dod';
import { runCostGate } from '../core/gates/cost';
import { buildReceipt, writeReceipt } from '../core/receipt';
import type { GateResult, Receipt, ChangeRef } from '../types';

export function runCheck(argv: string[]): void {
  const { flags, opts } = parseArgs(argv);
  const policy = loadPolicy();

  const staged = flags.has('staged');
  const base = opts.base ?? (staged ? undefined : 'HEAD');
  const diff = gitDiff({ base, staged });

  const change: ChangeRef = {
    ref: staged ? 'staged' : base,
    diff_sha256: diff ? createHash('sha256').update(diff).digest('hex') : undefined,
    files: diff ? countFiles(diff) : 0,
  };

  const results: GateResult[] = runDodGates(policy, diff);
  const cost = opts.cost !== undefined ? Number(opts.cost) : undefined;
  const costGate = runCostGate(policy, cost);
  if (costGate) results.push(costGate);

  const receipt = buildReceipt(
    policy,
    results,
    change,
    cost !== undefined ? { usd: cost, cap_usd: policy.cost?.max_usd_per_change } : undefined,
  );

  if (flags.has('json')) {
    console.log(JSON.stringify(receipt, null, 2));
  } else {
    printReceipt(receipt);
  }

  const path = writeReceipt(receipt);
  if (!flags.has('json')) console.log(`\nReceipt: ${path}`);

  // Exit non-zero unless the change earned a passing stamp — this is what gates CI.
  process.exitCode = receipt.verdict === 'pass' ? 0 : 1;
}

function gitDiff(o: { base?: string; staged?: boolean }): string {
  const args = o.staged ? ['diff', '--staged'] : o.base ? ['diff', o.base] : ['diff'];
  const r = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return r.status === 0 ? r.stdout : '';
}

function countFiles(diff: string): number {
  return (diff.match(/^diff --git /gm) || []).length;
}

const TAG: Record<string, string> = { pass: 'PASS', fail: 'FAIL', 'needs-human': 'HUMAN', warn: 'WARN' };

function printReceipt(r: Receipt): void {
  const rule = '─'.repeat(52);
  console.log(`\nHallmark · ${r.team ?? 'change'} · policy v${r.policy_version}`);
  console.log(rule);
  for (const g of r.results) {
    console.log(`  [${(TAG[g.verdict] ?? '').padEnd(5)}] ${g.id}  —  ${g.description}`);
    if (g.detail && g.verdict !== 'pass') console.log(`          ↳ ${g.detail}`);
  }
  console.log(rule);
  const banner =
    r.verdict === 'pass' ? 'STAMPED — receipt issued'
    : r.verdict === 'needs-human' ? 'HELD — needs human sign-off'
    : 'BLOCKED — Definition of Done not met';
  console.log(`  ${TAG[r.verdict]}: ${banner}`);
  console.log(`  integrity ${r.integrity_sha256.slice(0, 16)}…  ·  ${r.change.files ?? 0} file(s)`);
}
