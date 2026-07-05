import { createHash } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Policy, GateResult, Receipt, ChangeRef } from '../types';

export const RECEIPT_VERSION = 'receipt/0.2';

// Assemble the receipt and seal it with an integrity hash over its own body.
export function buildReceipt(
  policy: Policy,
  results: GateResult[],
  change: ChangeRef,
  cost?: Receipt['cost'],
): Receipt {
  // Only blocking gates decide the verdict. warn and skipped never block.
  const blocking = results.filter((r) => r.severity === 'block');
  const verdict: Receipt['verdict'] =
    blocking.some((r) => r.verdict === 'fail') ? 'fail'
    : blocking.some((r) => r.verdict === 'needs-human') ? 'needs-human'
    : 'pass';

  const body: Omit<Receipt, 'integrity_sha256'> = {
    hallmark: RECEIPT_VERSION,
    id: shortId(change.diff_sha256 ?? new Date().toISOString()),
    created_at: new Date().toISOString(),
    policy_version: policy.version,
    team: policy.team,
    change,
    results,
    cost,
    verdict,
  };

  return { ...body, integrity_sha256: sha256(JSON.stringify(body)) };
}

export function writeReceipt(receipt: Receipt): string {
  const dir = resolve(process.cwd(), '.hallmark/receipts');
  mkdirSync(dir, { recursive: true });
  const path = resolve(dir, `${receipt.id}.json`);
  writeFileSync(path, JSON.stringify(receipt, null, 2) + '\n');
  return path;
}

function sha256(s: string): string {
  return createHash('sha256').update(s).digest('hex');
}

function shortId(seed: string): string {
  return sha256(seed).slice(0, 10);
}
