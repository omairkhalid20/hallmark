# The Hallmark Manifesto

## The pipeline became a loop

The software development life cycle was designed for a world where **humans were the execution unit**. Plan, write, review, ship — a line of people passing work down a pipeline.

That world is ending. Agents now write the code. A developer describes intent; Claude Code, Cursor, or Codex produces the diff. The human's job moved up a level: from *typing the code* to *deciding whether the code is good enough to carry their name*.

The pipeline is now a loop, and the human sits at the top of it as the orchestrator.

## Speed without a bar is just faster slop

Here is the uncomfortable truth the industry is living through in 2026: agents made *writing* code cheap and made *trusting* code expensive. PR queues fill with changes that compile and look plausible. Reviewers have become "the first human to ever read this," turned into unpaid graders of machine output. Teams merge faster and page more.

The bottleneck was never generation. It is **verification** — and every team is rebuilding the same one by hand: one person's `CLAUDE.md`, another's `.cursor/rules`, a Slack thread about "our definition of done," a SonarQube here, a cost dashboard there. None of it is shared, portable, or enforced.

## What a hallmark is

Since the 14th century, a **hallmark** is the stamp an assay office strikes into gold and silver to certify it meets the standard. Not a promise. Not a vibe. A physical mark, tied to a specific object, that says: *this was tested, and it passed.*

That is what AI-written code is missing. Not another agent. A **standard**, and **proof** that a change met it.

## What we believe

1. **Humans are the orchestrators, never the bottleneck and never replaced.** Agents draft; people decide and own the merge.
2. **"Done" is a team decision, and it should be written down once.** Not in five different rules files. One policy.
3. **The standard must follow the developer into whatever tool they use** — Claude Code, Cursor, Codex, Copilot — not live in one vendor's walled console.
4. **Enforcement beats suggestion.** A convention nobody checks is a convention nobody follows.
5. **Every change earns a receipt, or it doesn't merge.** Trust should be provable, not assumed. `No receipt, no merge.`
6. **Lightweight by default, heavyweight on demand.** A typo fix should not trigger a ceremony. A payments change should trigger everything.
7. **We are not a wrapper.** Hallmark configures the agents you already have and gets out of the way. We never proxy your model or hold your keys.

The SDLC gave teams a shared language for shipping software with humans in the loop. Hallmark is that shared language for the age where agents are in the loop and humans hold the pen.

Ship faster. Prove it was good. Keep the human at the top.
