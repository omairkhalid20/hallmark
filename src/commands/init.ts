import { writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from '../core/args';
import { POLICY_FILE } from '../core/policy';

const TEMPLATE = `# Your team's Definition of Done, enforced inside every coding agent.
# Docs: https://github.com/omairkhalid20/hallmark
version: 1
team: your-team

principles:
  - Humans orchestrate; agents draft.
  - Every change ships with a receipt.

conventions:
  - Describe your stack, style, and hard rules here so the agent starts informed.

dod:
  - id: builds
    description: The project builds / type-checks.
    check: echo "replace with your build or type-check command"

  - id: tests
    description: Tests pass.
    check: echo "replace with your test command"

  - id: intent-clear
    description: The change matches the task and is easy to review.
    review: true

review:
  enabled: true
  # Wire a coding-agent CLI to auto-grade review items; unset = hold for human sign-off.
  # command: ./scripts/review.sh
  # model: cross

cost:
  max_usd_per_change: 5.00

compile:
  agents_md: true
  claude: true
  cursor: true
  copilot: false
`;

export function runInit(argv: string[]): void {
  const { flags } = parseArgs(argv);
  const target = resolve(process.cwd(), POLICY_FILE);

  if (existsSync(target) && !flags.has('force')) {
    console.error(`${POLICY_FILE} already exists. Use --force to overwrite.`);
    process.exitCode = 1;
    return;
  }

  writeFileSync(target, TEMPLATE);
  console.log(`✔ Created ${POLICY_FILE}`);
  console.log('  1. Edit it — set your build/test commands and your rules.');
  console.log('  2. Run `hallmark compile` to write it into your coding agents.');
  console.log('  3. Run `hallmark check` when a change is done to earn a receipt.');
}
