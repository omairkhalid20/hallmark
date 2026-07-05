import { loadPolicy } from '../core/policy';
import { compile } from '../core/compile';

export function runCompile(): void {
  const policy = loadPolicy();
  const written = compile(policy);

  console.log('✔ Compiled your policy into:');
  for (const w of written) console.log(`  - ${w}`);
  console.log('\nEvery coding agent now starts each session knowing the team standards.');
  console.log('Re-run after editing hallmark.yml — the managed block updates in place.');
}
