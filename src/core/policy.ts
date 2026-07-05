import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import type { Policy } from '../types';

export const POLICY_FILE = 'hallmark.yml';

export function findPolicyPath(cwd = process.cwd()): string | null {
  for (const name of ['hallmark.yml', 'hallmark.yaml']) {
    const p = resolve(cwd, name);
    if (existsSync(p)) return p;
  }
  return null;
}

export function loadPolicy(cwd = process.cwd()): Policy {
  const path = findPolicyPath(cwd);
  if (!path) {
    throw new Error(`No ${POLICY_FILE} found here. Run \`hallmark init\` to create one.`);
  }
  let raw: unknown;
  try {
    raw = parse(readFileSync(path, 'utf8'));
  } catch (e) {
    throw new Error(`Could not parse ${POLICY_FILE}: ${(e as Error).message}`);
  }
  return validatePolicy(raw);
}

// Validation with human-readable errors — the error message is the product.
export function validatePolicy(raw: unknown): Policy {
  if (!raw || typeof raw !== 'object') {
    throw new Error('hallmark.yml is empty or not a mapping.');
  }
  const p = raw as Record<string, any>;

  if (typeof p.version !== 'number') {
    throw new Error('hallmark.yml: `version` (a number) is required.');
  }
  if (!Array.isArray(p.dod) || p.dod.length === 0) {
    throw new Error('hallmark.yml: `dod` must list at least one item — that is your Definition of Done.');
  }

  const ids = new Set<string>();
  p.dod.forEach((item: any, i: number) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`hallmark.yml: dod[${i}] is not a mapping.`);
    }
    if (!item.id) throw new Error(`hallmark.yml: dod[${i}] is missing \`id\`.`);
    if (ids.has(item.id)) throw new Error(`hallmark.yml: duplicate dod id "${item.id}".`);
    ids.add(item.id);
    if (!item.description) {
      throw new Error(`hallmark.yml: dod "${item.id}" is missing \`description\`.`);
    }
    if (item.severity && item.severity !== 'block' && item.severity !== 'warn') {
      throw new Error(`hallmark.yml: dod "${item.id}" \`severity\` must be "block" or "warn".`);
    }
  });

  return p as Policy;
}
