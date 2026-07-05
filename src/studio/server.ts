import { createServer, IncomingMessage, ServerResponse } from 'node:http';
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse, stringify } from 'yaml';
import type { Policy } from '../types';
import { HTML } from './ui';
import { compile } from '../core/compile';
import { validatePolicy } from '../core/policy';
import { evaluate, detectStack, testCommand } from '../core/engine';
import { writeReceipt } from '../core/receipt';

export interface StudioOpts {
  port: number;
  dir: string;
}

const KNOWN = ['version', 'team', 'principles', 'conventions', 'stages', 'dod', 'review', 'cost', 'context', 'compile'];

// Start the local Studio server. Resolves with the URL once listening.
export function startStudio(opts: StudioOpts): Promise<string> {
  process.chdir(opts.dir);

  const server = createServer((req, res) => {
    route(req, res, opts.dir).catch((e: unknown) => send(res, 500, { error: (e as Error).message }));
  });

  return new Promise((resolveUrl, reject) => {
    let port = opts.port;
    let tries = 0;
    const listen = () => {
      server.once('error', (err: NodeJS.ErrnoException) => {
        if (err.code === 'EADDRINUSE' && tries++ < 15) {
          port++;
          listen();
        } else {
          reject(err);
        }
      });
      server.listen(port, '127.0.0.1', () => resolveUrl(`http://localhost:${port}`));
    };
    listen();
  });
}

async function route(req: IncomingMessage, res: ServerResponse, dir: string): Promise<void> {
  const url = (req.url || '/').split('?')[0];
  const method = req.method || 'GET';

  if (method === 'GET' && (url === '/' || url === '/index.html')) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(HTML);
    return;
  }

  if (url === '/api/state' && method === 'GET') {
    return send(res, 200, readState(dir));
  }

  if (url === '/api/policy' && method === 'PUT') {
    const body = await readJson(req);
    try {
      return send(res, 200, savePolicy(dir, body.policy as Policy));
    } catch (e) {
      return send(res, 400, { error: (e as Error).message });
    }
  }

  if (url === '/api/check' && method === 'POST') {
    const body = await readJson(req).catch(() => ({}));
    const state = readState(dir);
    if (!state.policy) return send(res, 400, { error: state.error || 'No valid policy to run.' });
    const receipt = evaluate(state.policy, { cost: body?.cost });
    writeReceipt(receipt);
    return send(res, 200, { receipt });
  }

  if (url === '/api/gate/test' && method === 'POST') {
    const body = await readJson(req);
    return send(res, 200, testCommand(String(body?.verify || '')));
  }

  send(res, 404, { error: 'not found' });
}

interface State {
  exists: boolean;
  yaml: string;
  policy: Policy | null;
  error?: string;
  unknownKeys: string[];
  detected: ReturnType<typeof detectStack>;
}

function readState(dir: string): State {
  const path = resolve(dir, 'hallmark.yml');
  const detected = detectStack(dir);
  if (!existsSync(path)) return { exists: false, yaml: '', policy: null, unknownKeys: [], detected };

  const yaml = readFileSync(path, 'utf8');
  let policy: Policy | null = null;
  let error: string | undefined;
  let unknownKeys: string[] = [];
  try {
    const obj = (parse(yaml) as Record<string, unknown>) || {};
    unknownKeys = Object.keys(obj).filter((k) => !KNOWN.includes(k));
    policy = validatePolicy(obj);
  } catch (e) {
    error = (e as Error).message;
  }
  return { exists: true, yaml, policy, error, unknownKeys, detected };
}

function savePolicy(dir: string, incoming: Policy): { ok: true; yaml: string; written: string[] } {
  validatePolicy(incoming);
  const path = resolve(dir, 'hallmark.yml');

  // Preserve any keys the editor doesn't manage (round-trip safety).
  let existing: Record<string, unknown> = {};
  if (existsSync(path)) {
    try {
      existing = (parse(readFileSync(path, 'utf8')) as Record<string, unknown>) || {};
    } catch {
      /* ignore a previously-broken file */
    }
  }

  const inc = incoming as unknown as Record<string, unknown>;
  const ordered: Record<string, unknown> = {};
  for (const k of KNOWN) {
    if (inc[k] !== undefined) ordered[k] = inc[k];
  }
  for (const k of Object.keys(existing)) {
    if (!KNOWN.includes(k)) ordered[k] = existing[k];
  }

  const yaml = stringify(ordered, { lineWidth: 0 });
  writeFileSync(path, yaml);

  let written: string[] = [];
  try {
    written = compile(incoming);
  } catch {
    /* compile is best-effort from the UI */
  }
  return { ok: true, yaml, written };
}

function readJson(req: IncomingMessage): Promise<any> {
  return new Promise((resolveBody, reject) => {
    let data = '';
    req.on('data', (c) => {
      data += c;
      if (data.length > 8 * 1024 * 1024) reject(new Error('body too large'));
    });
    req.on('end', () => {
      try {
        resolveBody(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function send(res: ServerResponse, status: number, body: unknown): void {
  const json = JSON.stringify(body);
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(json);
}
