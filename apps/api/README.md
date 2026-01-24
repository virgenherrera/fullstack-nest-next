# API (NestJS)

Back to root: `README.md`  
Back to apps: `apps/README.md`

## Setup

```bash
pnpm install
```

## Dev

```bash
pnpm -C apps/api dev
```

## Tests

Static checks (security + eslint + prettier):

```bash
pnpm -C apps/api run test:static
```

Full CI flow:

```bash
pnpm -C apps/api run test:ci
```

## Build

```bash
pnpm -C apps/api run build:app
```

## OpenAPI Artifact

Generated at root:

```
api-docs/open-api.json
```

## Health

```
GET /api/health?appMeta=true&uptime=true
```
