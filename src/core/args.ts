export interface Args {
  flags: Set<string>;
  opts: Record<string, string>;
  positionals: string[];
}

// Tiny, dependency-free argv parser.
//   --staged            -> flag
//   --base HEAD         -> opt { base: "HEAD" }
//   --cost 2.50         -> opt { cost: "2.50" }
export function parseArgs(argv: string[]): Args {
  const flags = new Set<string>();
  const opts: Record<string, string> = {};
  const positionals: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        opts[key] = next;
        i++;
      } else {
        flags.add(key);
      }
    } else {
      positionals.push(a);
    }
  }
  return { flags, opts, positionals };
}
