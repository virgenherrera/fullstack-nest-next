# Fullstack Nest + Next (Monorepo)

TypeScript-first monorepo with a NestJS API, Next.js web app, Playwright E2E, and shared packages.

- Apps: `apps/api`, `apps/web`, `apps/e2e`
- Packages: `packages/constants`, `packages/schemas`

Quick navigation:

- Apps index: `apps/README.md`
- Packages index: `packages/README.md`
- API docs artifact: `api-docs/open-api.json`

## Requirements

- Node: `>=24.12.0 <25`
- pnpm: `10.28.1`

## Setup

```bash
pnpm install
```

## Local Dev

```bash
pnpm dev
```

## Tests

Static checks (security + eslint + prettier):

```bash
pnpm run test:static
```

Full CI flow:

```bash
pnpm run test:ci
```

## Bump Dependencies

Each app/package uses its own `.ncurc.json` and runs `doctorTest` with `test:ci`.

```bash
pnpm run bumpDependencies
```

## Structure

```
apps/
  api/
  web/
  e2e/
packages/
  constants/
  schemas/
```

## Read More

- API: `apps/api/README.md`
- Web: `apps/web/README.md`
- E2E: `apps/e2e/README.md`
- Packages: `packages/README.md`
