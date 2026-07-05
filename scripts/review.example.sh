#!/usr/bin/env bash
# Example Hallmark reviewer — grades ONE Definition-of-Done item using a coding-agent CLI.
#
# Contract:
#   stdin  : {"item": {"id","description"}, "diff": "...", "model": "..."}
#   stdout : {"verdict": "pass" | "fail" | "needs-human", "detail": "one sentence"}
#
# Wire it in hallmark.yml:
#   review:
#     command: ./scripts/review.example.sh
#     model: cross   # point at a DIFFERENT model than the author for an independent pass
set -euo pipefail

payload="$(cat)"
requirement="$(printf '%s' "$payload" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(JSON.parse(s).item.description))')"
diff="$(printf '%s' "$payload" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(JSON.parse(s).diff||""))')"

prompt="You are a strict, independent code reviewer. Judge ONLY this requirement against the diff.
Requirement: ${requirement}

Answer with a single JSON object and nothing else:
{\"verdict\":\"pass\"|\"fail\"|\"needs-human\",\"detail\":\"one sentence why\"}

Diff:
${diff}"

# Claude Code in headless mode as the reviewer. Swap `claude -p` for `codex exec`,
# `gemini`, or any agent CLI. Using a different model here = a real cross-model pass.
claude -p "$prompt" 2>/dev/null || echo '{"verdict":"needs-human","detail":"reviewer unavailable"}'
