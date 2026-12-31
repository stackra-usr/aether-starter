# Aether Starter

Template for an Aether project. One source. Thin hosts. Full monorepo skeleton.

![Aether](./assets/banner.jpg)

## Structure

```
aether-starter/
├── packages/
│   ├── core/              @aether/core — define.*, Result, schema types
│   ├── commerce/          example domain package
│   └── tooling/
│       ├── typescript/    @aether/typescript-config
│       ├── oxlint/        @aether/oxlint-config
│       ├── vitest/        @aether/vitest-config
│       ├── tsdown/        @aether/tsdown-config
│       └── commitlint/    @aether/commitlint-config
├── hosts/
│   ├── web/               thin web host
│   ├── desktop/           thin desktop host
│   └── mobile/            thin mobile host
├── assets/                brand assets
├── aether.config.ts       project config
├── pnpm-workspace.yaml
└── turbo.json
```

## Packages

| Package | Role |
|---------|------|
| `@aether/core` | Authoring surface |
| `@aether/host-web` | Thin web renderer |
| `@aether/host-desktop` | Thin desktop renderer |
| `@aether/host-mobile` | Thin mobile renderer |

## Getting started

```bash
pnpm install
pnpm typecheck
```

## Docs

See the [Aether repo](https://github.com/stackra-usr/aether) for the framework design.
