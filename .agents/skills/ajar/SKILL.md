---
name: ajar
description: Use when changing Ajar's product, office, copy, API, or database, and before pushing. Keeps the product rules and the same checks CI runs.
---

# Ajar

Read the docs before changing the product:

- `docs/PRODUCT_CONTEXT.md` for what exists and what must not break
- `docs/BRAND.md` for the name, voice, and UI copy
- `docs/SYSTEM_DESIGN.md` for the API or the database

## Rules

- The product name stays Ajar.
- The default door is Ask first.
- Proximity never starts a call.
- Roles are owner, admin, member, and guest.
- The access token never goes on the socket address.

## Before pushing

Review the diff. Run the same checks CI runs.

Web, from the repo root:

```bash
npm run typecheck
npm run lint
npm run build
```

API, from `server`, with Postgres on `127.0.0.1:55432` and Redis on `127.0.0.1:16379`:

```bash
npm run migrate
npm run typecheck
npm test
```

Do not push a failing tree, a secret, or the art pack. Beads stay open until the pull request is merged.

For the session, an issue explanation, the checks, or a pull request, follow the matching skill beside this one: `ajar-workflow`, `ajar-issue`, `ajar-test`, `ajar-pr`.
