import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { Policy } from '../types';

const START = '<!-- hallmark:start -->';
const END = '<!-- hallmark:end -->';

// Render the policy as the Markdown block every coding agent reads.
export function policyToMarkdown(policy: Policy): string {
  const out: string[] = [];
  out.push('## Team standards (managed by Hallmark)');
  out.push('');
  out.push('_Generated from `hallmark.yml`. Do not edit between the hallmark markers — run `hallmark compile` instead._');
  out.push('');

  if (policy.principles?.length) {
    out.push('### Principles');
    for (const p of policy.principles) out.push(`- ${p}`);
    out.push('');
  }
  if (policy.conventions?.length) {
    out.push('### Conventions');
    for (const c of policy.conventions) out.push(`- ${c}`);
    out.push('');
  }

  out.push('### Definition of Done');
  out.push('Before you treat a change as complete, satisfy every item below. Hallmark verifies these and will not issue a receipt if a blocking item fails.');
  out.push('');
  for (const item of policy.dod) {
    const how = item.check
      ? `verified by \`${item.check}\``
      : item.review
        ? 'reviewed for intent & quality'
        : 'manual attestation';
    const sev = item.severity === 'warn' ? ' _(warn)_' : '';
    out.push(`- **${item.id}** — ${item.description} (${how})${sev}`);
  }
  out.push('');

  const inlined = inlineContext(policy);
  if (inlined) {
    out.push('### Shared context');
    out.push(inlined);
  }

  if (policy.cost?.max_usd_per_change) {
    out.push('### Cost');
    out.push(`- Keep each change under $${policy.cost.max_usd_per_change.toFixed(2)}. Reach for the cheapest model that does the job well.`);
    out.push('');
  }

  return out.join('\n').trim() + '\n';
}

function inlineContext(policy: Policy): string {
  const parts: string[] = [];
  for (const rel of policy.context?.include ?? []) {
    const abs = resolve(process.cwd(), rel);
    if (existsSync(abs)) {
      parts.push(`\n#### ${rel}\n\n${readFileSync(abs, 'utf8').trim()}\n`);
    } else {
      console.warn(`  ! context.include: ${rel} not found — skipping.`);
    }
  }
  return parts.join('\n');
}

// Write the block into a file, preserving anything the team wrote around it.
function writeManagedBlock(path: string, body: string): void {
  const block = `${START}\n${body.trim()}\n${END}\n`;
  const abs = resolve(process.cwd(), path);
  mkdirSync(dirname(abs), { recursive: true });

  if (existsSync(abs)) {
    const cur = readFileSync(abs, 'utf8');
    if (cur.includes(START) && cur.includes(END)) {
      const re = new RegExp(`${escapeRe(START)}[\\s\\S]*?${escapeRe(END)}\\n?`);
      writeFileSync(abs, cur.replace(re, block));
      return;
    }
    writeFileSync(abs, `${cur.trimEnd()}\n\n${block}`);
    return;
  }
  writeFileSync(abs, block);
}

function writeWholeFile(path: string, content: string): void {
  const abs = resolve(process.cwd(), path);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content);
}

function cursorRuleFile(policy: Policy): string {
  const frontmatter = ['---', 'description: Team standards enforced by Hallmark', 'alwaysApply: true', '---', '', ''].join('\n');
  return frontmatter + policyToMarkdown(policy);
}

// Compile the policy into each configured coding-agent target. Returns paths written.
export function compile(policy: Policy): string[] {
  const t = policy.compile ?? {};
  const targets = {
    agents_md: t.agents_md ?? true,
    claude: t.claude ?? true,
    cursor: t.cursor ?? true,
    copilot: t.copilot ?? false,
  };

  const md = policyToMarkdown(policy);
  const written: string[] = [];

  if (targets.agents_md) { writeManagedBlock('AGENTS.md', md); written.push('AGENTS.md'); }
  if (targets.claude) { writeManagedBlock('CLAUDE.md', md); written.push('CLAUDE.md'); }
  if (targets.cursor) { writeWholeFile('.cursor/rules/hallmark.mdc', cursorRuleFile(policy)); written.push('.cursor/rules/hallmark.mdc'); }
  if (targets.copilot) { writeManagedBlock('.github/copilot-instructions.md', md); written.push('.github/copilot-instructions.md'); }

  return written;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
