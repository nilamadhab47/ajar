---
name: ajar-pr
description: Opens and reviews an Ajar pull request against main, with the CI checks and the product rules. Use when the user asks to raise a pull request, review a pull request, or prepare a merge.
---

# Ajar pull requests

The default branch is `main`. Open the pull request with `gh`. Do not merge unless the user asks.

## Before opening

1. Read the diff against the base branch.
2. Run the testing skill. Do not open a pull request on a failing tree.
3. Confirm the diff has no secret, no `.env`, and no art pack.
4. Review against the Ajar rules: the product name stays Ajar, the default door is Ask first, proximity never starts a call, roles are owner, admin, member, and guest, and the access token never goes on the socket address.

A review finding that must be fixed comes before the pull request. A smaller note can go in the body.

## Open it

Commit only when the user asked for the pull request or the commit. Push the branch, then:

```bash
gh pr create --base main --title "<what a person can now do>" --body "$(cat <<'EOF'
## Summary
- <outcome>

## Test plan
- [x] <checks that ran>
- [ ] <checks a person still needs to click>

EOF
)"
```

The title says the outcome, not the file names. The body stays short.

## After it is open

Return the pull request URL. Leave the bead open until the pull request is merged. If CI is red, read the failed job and fix that before asking for a merge.

CI reports two checks, `Web` and `API`. `main` does not require them until branch protection is turned on. A red run is still a reason not to merge.
