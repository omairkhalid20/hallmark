#!/usr/bin/env node
import { runInit } from './commands/init';
import { runCompile } from './commands/compile';
import { runCheck } from './commands/check';
import { runStudio } from './commands/studio';

const VERSION = '0.1.0';

function help(): void {
  console.log(`hallmark ${VERSION} — git-native quality gates for AI-written code

Usage: hallmark <command> [options]

Commands:
  init       Create a hallmark.yml in this repo
  studio     Open the visual editor for your lifecycle (local web app)
  compile    Write your policy into every coding agent (AGENTS.md, CLAUDE.md, .cursor/rules…)
  check      Run the gates on the current change and issue a receipt
  help       Show this help
  version    Show the version

Options (studio):
  --port <n>       Port to serve on (default: 4600)
  --dir <path>     Project directory to edit (default: current)
  --no-open        Don't open the browser automatically

Options (check):
  --base <ref>     Diff against this git ref (default: HEAD)
  --staged         Check staged changes only
  --stage <id>     Run only one lifecycle stage (e.g. test)
  --cost <usd>     Report the change's spend for the cost gate
  --json           Emit the receipt as JSON

Docs: https://github.com/omairkhalid20/hallmark`);
}

async function main(): Promise<void> {
  const [cmd, ...rest] = process.argv.slice(2);
  switch (cmd) {
    case 'init':
      return runInit(rest);
    case 'studio':
      return runStudio(rest);
    case 'compile':
      return runCompile();
    case 'check':
      return runCheck(rest);
    case 'version':
    case '--version':
    case '-v':
      console.log(VERSION);
      return;
    case undefined:
    case 'help':
    case '--help':
    case '-h':
      return help();
    default:
      console.error(`Unknown command: ${cmd}\n`);
      help();
      process.exitCode = 1;
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
