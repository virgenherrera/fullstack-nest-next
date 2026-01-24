# E2E (Playwright)

Back to root: `README.md`  
Back to apps: `apps/README.md`

## Setup

```bash
pnpm install
pnpm -C apps/e2e exec playwright install
```

## Tests

Static checks (security + eslint + prettier):

```bash
pnpm -C apps/e2e run test:static
```

Full CI flow:

```bash
pnpm -C apps/e2e run test:ci
```

Smoke / regression:

```bash
pnpm -C apps/e2e run test:smoke
pnpm -C apps/e2e run test:regression
```

Headed:

```bash
pnpm -C apps/e2e run test:headed:chrome
pnpm -C apps/e2e run test:headed:edge
pnpm -C apps/e2e run test:headed:firefox
```
