import { writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from '../core/args';
import { POLICY_FILE } from '../core/policy';

const TEMPLATE = `# Your team's software lifecycle, in plain English, enforced in every coding agent.
# Docs: https://github.com/omairkhalid20/hallmark
version: 2
team: your-team

principles:
  - Humans orchestrate; agents draft.
  - Every change ships with a receipt.

conventions:
  - Describe your stack, style, and hard rules here so the agent starts informed.

# Stages run in order. Each gate is a rule + how it's verified:
#   verify: <command>   a check that passes on exit 0
#   review: true        an independent reviewer (model or human)
#   manual: true        a human sign-off
# Add \`paths: ["src/**"]\` to a gate to run it only when those files change.
stages:
  - id: build
    when: on every change
    gates:
      - rule: The project builds
        verify: echo "replace with your build command"

  - id: test
    when: before merge
    gates:
      - rule: Tests pass
        verify: echo "replace with your test command"

  - id: review
    when: before merge
    gates:
      - rule: The change matches the task and is easy to review
        review: true
        severity: warn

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
  console.log('  1. Edit it — describe your build/test/review stages in plain English.');
  console.log('  2. Run `hallmark compile` to write it into your coding agents.');
  console.log('  3. Run `hallmark check` when a change is done to earn a receipt.');
}
