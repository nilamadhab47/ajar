---
name: ajar-workflow
description: Runs an Ajar work session from the Beads queue through a branch and a handoff. Use when starting work, asking what is next, claiming an issue, creating a branch, or finishing a change in this repository.
---

# Ajar workflow

Beads is the queue. Do not keep a separate task list.

## Start

```bash
bd ready
bd list --status=in_progress
```

If the user named an issue, `bd show <id>` before editing. Claim it:

```bash
bd update <id> --claim
```

Work only an issue that is ready, or one the user named. A blocked issue waits for its blocker.

## Branch

Branch from the latest `main` unless the user names another base.

```bash
git fetch origin
git checkout main
git merge --ff-only origin/main
git checkout -b <issue-id>-<short-name>
```

Read `docs/PRODUCT_CONTEXT.md` before changing product code. For copy, read `docs/BRAND.md`. For the API or database, read `docs/SYSTEM_DESIGN.md`.

## Finish

Run the checks in the testing skill. Leave the bead open until the pull request is merged.

Do not commit, push, or sync Beads unless the user asks. At handoff, say the changed files, the checks that ran, the issue id, and the commands still waiting for approval.

When the user asks to open the pull request, follow the pull-request skill.
