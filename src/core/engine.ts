import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Policy, GateResult, Receipt, ChangeRef } from '../types';
import { normalize } from './policy';
import { runStages } from './run';
import { runCostGate } from './gates/cost';
import { buildReceipt } from './receipt';

export interface EvalOpts {
  base?: string;
  staged?: boolean;
  cost?: number;
  only?: string;
}

// Evaluate a policy against the current change and produce a receipt.
// Shared by `hallmark check` and Hallmark Studio.
export function evaluate(policy: Policy, opts: EvalOpts = {}): Receipt {
  const stages = normalize(policy);
  const base = opts.base ?? (opts.staged ? undefined : 'HEAD');
  const diff = gitDiff({ base, staged: opts.staged });
  const changedFiles = gitFiles({ base, staged: opts.staged });

  const change: ChangeRef = {
    ref: opts.staged ? 'staged' : base,
    diff_sha256: diff ? sha256(diff) : undefined,
    files: changedFiles ? changedFiles.length : 0,
  };

  const results: GateResult[] = runStages(stages, { policy, diff, changedFiles, only: opts.only });

  if (!opts.only || opts.only === 'budget') {
    const cg = runCostGate(policy, opts.cost);
    if (cg) results.push(cg);
  }

  return buildReceipt(
    policy,
    results,
    change,
    opts.cost !== undefined ? { usd: opts.cost, cap_usd: policy.cost?.max_usd_per_change } : undefined,
  );
}

// Run a single command gate — powers Studio's "test this gate" dry-run.
export function testCommand(cmd: string): { ok: boolean; output: string } {
  if (!cmd.trim()) return { ok: false, output: 'no command to run' };
  const r = spawnSync(cmd, { shell: true, encoding: 'utf8' });
  const output = `${r.stdout || ''}${r.stderr || ''}`.replace(/\r/g, '').trim();
  return { ok: r.status === 0, output: output.slice(-4000) || `exit ${r.status}` };
}

export interface Detected {
  stack?: string;
  build?: string;
  test?: string;
  lint?: string;
}

// Detect the project's stack so Studio can suggest working default gates.
export function detectStack(dir = process.cwd()): Detected {
  const has = (f: string) => existsSync(resolve(dir, f));
  const read = (f: string) => {
    try {
      return readFileSync(resolve(dir, f), 'utf8');
    } catch {
      return '';
    }
  };

  if (has('package.json')) {
    let scripts: Record<string, string> = {};
    try {
      scripts = JSON.parse(read('package.json')).scripts ?? {};
    } catch {
      /* ignore */
    }
    return {
      stack: 'Node',
      build: scripts.build ? 'npm run build' : scripts.typecheck ? 'npm run typecheck' : undefined,
      test: scripts.test ? 'npm test' : undefined,
      lint: scripts.lint ? 'npm run lint' : undefined,
    };
  }
  if (has('pyproject.toml') || has('requirements.txt') || has('setup.py')) {
    return { stack: 'Python', test: 'pytest -q', lint: 'ruff check .' };
  }
  if (has('go.mod')) return { stack: 'Go', build: 'go build ./...', test: 'go test ./...', lint: 'go vet ./...' };
  if (has('Cargo.toml')) return { stack: 'Rust', build: 'cargo build', test: 'cargo test', lint: 'cargo clippy' };
  if (has('pom.xml')) return { stack: 'Java (Maven)', build: 'mvn -q compile', test: 'mvn -q test' };
  if (has('build.gradle') || has('build.gradle.kts')) return { stack: 'Gradle', build: './gradlew build', test: './gradlew test' };
  return {};
}

function gitDiff(o: { base?: string; staged?: boolean }): string {
  const args = o.staged ? ['diff', '--staged'] : o.base ? ['diff', o.base] : ['diff'];
  const r = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return r.status === 0 ? r.stdout : '';
}

function gitFiles(o: { base?: string; staged?: boolean }): string[] | null {
  const args = o.staged ? ['diff', '--staged', '--name-only'] : o.base ? ['diff', o.base, '--name-only'] : ['diff', '--name-only'];
  const r = spawnSync('git', args, { encoding: 'utf8' });
  if (r.status !== 0) return null;
  return r.stdout.split('\n').map((s) => s.trim()).filter(Boolean);
}

function sha256(s: string): string {
  return createHash('sha256').update(s).digest('hex');
}
