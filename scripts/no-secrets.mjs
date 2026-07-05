#!/usr/bin/env node
// A portable Definition-of-Done check: fail if the change introduces a real secret.
// It looks for secret *values* (known token formats, or a key assigned a long value) —
// not the mere words — so it won't flag docs or code that just mentions "token".
// Annotate an intentional false positive with a `hallmark:allow-secret` comment.
import { execSync } from 'node:child_process';

function addedLines() {
  for (const cmd of ['git diff --unified=0 HEAD', 'git diff --unified=0']) {
    try {
      return execSync(cmd, { encoding: 'utf8' })
        .split('\n')
        .filter((l) => l.startsWith('+') && !l.startsWith('+++'));
    } catch {
      // not a git repo yet, or no HEAD — try the next form
    }
  }
  return [];
}

const patterns = [
  /\bgh[posur]_[A-Za-z0-9]{30,}/, // GitHub token
  /\bsk-[A-Za-z0-9]{32,}/, // OpenAI-style key
  /\bAKIA[0-9A-Z]{16}\b/, // AWS access key id
  /\bxox[baprs]-[A-Za-z0-9-]{10,}/, // Slack token
  /-----BEGIN [A-Z ]+PRIVATE KEY-----/, // private key block
  /(api[_-]?key|secret|token|password)["']?\s*[:=]\s*["'][^"']{12,}["']/i, // an assigned secret value
];

const offenders = addedLines().filter(
  (l) => !/hallmark:allow-secret/.test(l) && patterns.some((re) => re.test(l)),
);

if (offenders.length) {
  console.error('Possible secret introduced:');
  for (const l of offenders.slice(0, 3)) console.error('  ' + l.replace(/^\+/, '').trim().slice(0, 100));
  process.exit(1);
}
