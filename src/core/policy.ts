import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import type { Policy, Gate, NormStage, NormGate, GateKind } from '../types';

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
  if (!path) throw new Error(`No ${POLICY_FILE} found here. Run \`hallmark init\` to create one.`);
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
  if (!raw || typeof raw !== 'object') throw new Error('hallmark.yml is empty or not a mapping.');
  const p = raw as Record<string, any>;

  if (typeof p.version !== 'number') throw new Error('hallmark.yml: `version` (a number) is required.');

  const hasStages = Array.isArray(p.stages) && p.stages.length > 0;
  const hasDod = Array.isArray(p.dod) && p.dod.length > 0;
  if (!hasStages && !hasDod) {
    throw new Error('hallmark.yml: define `stages` (recommended) or `dod` — that is what Hallmark enforces.');
  }

  if (hasStages) {
    p.stages.forEach((s: any, i: number) => {
      if (!s || typeof s !== 'object' || !s.id) throw new Error(`hallmark.yml: stages[${i}] needs an \`id\`.`);
      if (!Array.isArray(s.gates) || s.gates.length === 0) {
        throw new Error(`hallmark.yml: stage "${s.id}" needs at least one gate.`);
      }
      s.gates.forEach((g: any, j: number) => {
        if (!g || !g.rule) {
          throw new Error(`hallmark.yml: stage "${s.id}" gate[${j}] needs a \`rule\` (a one-line requirement).`);
        }
      });
    });
  }

  return p as Policy;
}

// Normalize v1 (dod) and v2 (stages) into one internal shape the rest of the tool uses.
export function normalize(policy: Policy): NormStage[] {
  if (policy.stages?.length) {
    return policy.stages.map((s) => {
      const used = new Set<string>();
      return { id: s.id, when: s.when, gates: s.gates.map((g) => normGate(s.id, g, used)) };
    });
  }
  const used = new Set<string>();
  const gates = (policy.dod ?? []).map((d) =>
    normGate('done', { id: d.id, rule: d.description, verify: d.check, review: d.review, severity: d.severity }, used),
  );
  return [{ id: 'done', when: 'before merge', gates }];
}

function normGate(stage: string, g: Gate, used: Set<string>): NormGate {
  const kind: GateKind = g.verify ? 'verify' : g.review ? 'review' : 'manual';
  return {
    id: uniqueId(g.id ?? slug(g.rule), used),
    rule: g.rule,
    given: g.given,
    paths: g.paths,
    kind,
    verify: g.verify,
    severity: g.severity ?? 'block',
    stage,
  };
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'gate';
}

function uniqueId(base: string, used: Set<string>): string {
  let id = base;
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}
