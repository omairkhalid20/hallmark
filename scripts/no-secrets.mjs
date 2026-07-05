#!/usr/bin/env node
// A portable Definition-of-Done check: fail if the change introduces a secret.
// Cross-platform (no shell-isms) — a good template for your own custom gates.
import { execSync } from 'node:child_process';

function diff() {
  for (const cmd of ['git diff --unified=0 HEAD', 'git diff --unified=0']) {
    try {
      return execSync(cmd, { encoding: 'utf8' });
    } catch {
      // not a git repo yet, or no HEAD — fall through
    }
  }
  return '';
}

const pattern = /(api[_-]?key|secret|token|password|BEGIN [A-Z ]*PRIVATE KEY)/i;
const offenders = diff()
  .split('\n')
  .filter((l) => l.startsWith('+') && !l.startsWith('+++') && pattern.test(l));

if (offenders.length) {
  console.error('Possible secret introduced:');
  for (const l of offenders.slice(0, 3)) console.error('  ' + l.trim().slice(0, 100));
  process.exit(1);
}
