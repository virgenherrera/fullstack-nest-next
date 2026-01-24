# Web (Next.js)

Back to root: `README.md`  
Back to apps: `apps/README.md`

## Setup

```bash
pnpm install
```

## Dev

```bash
pnpm -C apps/web dev
```

## Tests

Static checks (security + eslint + prettier):

```bash
pnpm -C apps/web run test:static
```

Full CI flow:

```bash
pnpm -C apps/web run test:ci
```

## Build

```bash
pnpm -C apps/web build
```
