---
name: ajar-test
description: Runs Ajar's web and API checks, and says what still needs a browser. Use when testing a change, verifying a fix, preparing a pull request, or when the user asks to test.
---

# Ajar testing

Run the same checks CI runs. A passing typecheck is not a substitute for the server tests when the API changed.

## Services

Postgres and Redis come from Compose. Docker commands need access to the Docker socket.

```bash
docker compose up -d --wait postgres redis
```

Postgres is `127.0.0.1:55432`. Redis is `127.0.0.1:16379`. The API tests retry for a long time when Redis is down, so start Redis before `npm test`.

## Web

From the repo root:

```bash
npm run typecheck
npm run lint
npm run build
```

Warnings from lint are allowed. An error fails the check.

## API

From `server`:

```bash
npm run migrate
npm run typecheck
npm test
```

The root `npm test` script does not exist. Server tests live in `server`.

## Browser

When the change is visible in the app, exercise the path a person would take. A screenshot of the first paint is not enough. Check the related page that reads the same state.

The dev server is `npm run dev`. It needs to run outside a sandbox that blocks network interfaces. The site is `http://localhost:3000`. The office preview is `/demo`.

If a check could not run, say which one and why. Do not call the change verified.
