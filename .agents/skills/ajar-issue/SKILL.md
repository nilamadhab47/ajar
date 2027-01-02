---
name: ajar-issue
description: Explains an Ajar Beads issue in plain language, including blockers, acceptance, and what is already built. Use when the user asks what an issue means, what is next, which issues are open, or to list work.
---

# Ajar issues

Explain the issue. Do not start coding unless the user asks to do the work.

## Read it

```bash
bd show <id>
bd dep tree <id>
```

For the queue:

```bash
bd ready
bd list --status=open
bd list --status=in_progress
```

## Say it

Lead with the outcome for a person using Ajar, then the issue id.

Cover:

- What someone can do when the issue is done
- What already exists, if the code or docs show it
- What blocks it, and what it unblocks
- The acceptance criteria, in the same plain words

If the user asks for the list, group by epic and mark which issues are ready. Name the first ready issue. Do not invent issues that are not in Beads.

An epic is a group. A task is one piece of work. Priority 1 is ahead of priority 2.
