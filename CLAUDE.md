# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Heart vitals tracker built as HelloHeart interview prep. Demonstrates React/Node.js app development, fetch/transport layer, and array manipulation — these three topics are the interview focus.

## Commands

```bash
# Server (port 3000)
cd server && npm run dev       # ts-node with nodemon
cd server && npm test          # jest + supertest (uses :memory: SQLite)
cd server && npm test -- --testPathPattern=vitals  # single test file

# Web (port 5173)
cd web && npm run dev
cd web && npm test             # vitest

# Mobile
cd mobile && npx react-native run-ios
```

## Architecture

Three packages share the same shape — only the state layer differs:

```
server/src/
  db/setup.ts          — DatabaseSync (node:sqlite built-in, no native deps)
  middleware/validate.ts
  controllers/vitals.ts — all handlers typed as RequestHandler
  routes/vitals.ts      — /stats MUST be declared before /:id

web/src/ and mobile/src/ — identical:
  api/vitals.ts         — generic request<T> wrapper, URLSearchParams for query strings
  utils/vitalsOps.ts    — 6 pure functions (filter, sort, find, format, computeStats)
  hooks/useVitals.ts    — ONLY difference: web=useState/useEffect, mobile=React Query
```

## Key decisions

- `node:sqlite` (Node 25 built-in) instead of `better-sqlite3` — avoids node-gyp native compile
- `NODE_ENV=test` → `:memory:` DB; file DB otherwise
- `require.main === module` guards server start so supertest can import `app` without binding a port
- Web uses manual hooks; mobile uses React Query — intentional contrast for interview
- `[...vitals].sort(...)` — spread before sort to avoid mutating the original array
- `filterByNotes` with empty keyword must be guarded at call site: `search ? filterByNotes(data, search) : data` — `null?.includes('')` is `undefined` (falsy), which silently drops null-notes rows

## TypeScript

Strict mode everywhere. `node:sqlite` returns `Record<string, SQLOutputValue>` — cast via `as unknown as Vital`. Tests need `"types": ["node", "jest"]` in server tsconfig.
