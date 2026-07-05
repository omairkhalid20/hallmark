// Minimal, dependency-free glob matching for path-scoped gates.
// Supports ** (across path segments), * (within a segment), ? (one char),
// and a leading ! to negate. Enough to scope a gate to "src/**" or "!**/*.md".

function globToRe(glob: string): RegExp {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') {
        re += '.*';
        i++;
        if (glob[i + 1] === '/') i++;
      } else {
        re += '[^/]*';
      }
    } else if (c === '?') {
      re += '[^/]';
    } else {
      re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
  }
  return new RegExp('^' + re + '$');
}

function fileMatches(file: string, globs: string[]): boolean {
  const norm = file.replace(/\\/g, '/');
  const positive = globs.filter((g) => !g.startsWith('!'));
  const negative = globs.filter((g) => g.startsWith('!')).map((g) => g.slice(1));
  const included = positive.length === 0 ? true : positive.some((g) => globToRe(g).test(norm));
  const excluded = negative.some((g) => globToRe(g).test(norm));
  return included && !excluded;
}

/** A path-scoped gate applies if any changed file matches its globs. */
export function appliesTo(changedFiles: string[], globs: string[]): boolean {
  return changedFiles.some((f) => fileMatches(f, globs));
}
