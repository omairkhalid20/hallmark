import { parseArgs } from '../core/args';
import { loadPolicy } from '../core/policy';
import { evaluate } from '../core/engine';
import { writeReceipt } from '../core/receipt';
import type { Receipt } from '../types';

export function runCheck(argv: string[]): void {
  const { flags, opts } = parseArgs(argv);
  const policy = loadPolicy();

  const receipt = evaluate(policy, {
    base: opts.base,
    staged: flags.has('staged'),
    cost: opts.cost !== undefined ? Number(opts.cost) : undefined,
    only: opts.stage,
  });

  if (flags.has('json')) console.log(JSON.stringify(receipt, null, 2));
  else printReceipt(receipt);

  const path = writeReceipt(receipt);
  if (!flags.has('json')) console.log(`\nReceipt: ${path}`);

  // Exit non-zero unless the change earned a passing stamp — this is what gates CI.
  process.exitCode = receipt.verdict === 'pass' ? 0 : 1;
}

const TAG: Record<string, string> = { pass: 'PASS', fail: 'FAIL', 'needs-human': 'HUMAN', warn: 'WARN', skipped: 'SKIP' };

function printReceipt(r: Receipt): void {
  const rule = '─'.repeat(58);
  console.log(`\nHallmark · ${r.team ?? 'change'} · policy v${r.policy_version}`);
  console.log(rule);
  let stage = '';
  for (const g of r.results) {
    if (g.stage !== stage) {
      console.log(`  ▸ ${g.stage}`);
      stage = g.stage;
    }
    console.log(`    [${(TAG[g.verdict] ?? '').padEnd(5)}] ${g.rule}`);
    if (g.detail && g.verdict !== 'pass' && g.verdict !== 'skipped') console.log(`            ↳ ${g.detail}`);
  }
  console.log(rule);
  const banner =
    r.verdict === 'pass' ? 'STAMPED — receipt issued'
    : r.verdict === 'needs-human' ? 'HELD — needs human sign-off'
    : 'BLOCKED — a required gate did not pass';
  console.log(`  ${TAG[r.verdict]}: ${banner}`);
  console.log(`  integrity ${r.integrity_sha256.slice(0, 16)}…  ·  ${r.change.files ?? 0} file(s)`);
}
