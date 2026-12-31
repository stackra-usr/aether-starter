# Aether Starter

Minimal starter for [Aether](https://github.com/stackra-usr/aether).

Write TypeScript. The backend owns logic and UI. Hosts only render.

## Quick start

```sh
git clone https://github.com/stackra-usr/aether-starter.git
cd aether-starter
pnpm install
pnpm dev
```

## Layout

```text
packages/commerce/     # rules, queries, pages (product code)
hosts/web/             # thin web renderer
aether.config.ts       # package → target mapping
```

## Docs

See the main repo for the full design:

- https://github.com/stackra-usr/aether
