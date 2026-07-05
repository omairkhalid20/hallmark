import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { parseArgs } from '../core/args';
import { startStudio } from '../studio/server';

export async function runStudio(argv: string[]): Promise<void> {
  const { flags, opts } = parseArgs(argv);
  const port = opts.port ? Number(opts.port) : 4600;
  const dir = opts.dir ? resolve(opts.dir) : process.cwd();

  let url: string;
  try {
    url = await startStudio({ port, dir });
  } catch (e) {
    console.error(`Could not start Hallmark Studio: ${(e as Error).message}`);
    process.exitCode = 1;
    return;
  }

  const hasPolicy = existsSync(resolve(dir, 'hallmark.yml'));
  console.log('');
  console.log(`  ◆ Hallmark Studio  →  ${url}`);
  console.log(`  editing: ${dir}`);
  if (!hasPolicy) console.log('  no hallmark.yml yet — Studio will help you create one.');
  console.log('  press Ctrl+C to stop');
  console.log('');

  if (!flags.has('no-open')) openBrowser(url);
}

function openBrowser(url: string): void {
  try {
    if (process.platform === 'win32') {
      spawn('cmd', ['/c', 'start', '""', url], { stdio: 'ignore', detached: true }).unref();
    } else if (process.platform === 'darwin') {
      spawn('open', [url], { stdio: 'ignore', detached: true }).unref();
    } else {
      spawn('xdg-open', [url], { stdio: 'ignore', detached: true }).unref();
    }
  } catch {
    /* opening the browser is best-effort */
  }
}
