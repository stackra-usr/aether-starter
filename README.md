# Aether Starter

Runnable monorepo skeleton for an Aether project.

## Run

```bash
pnpm install
pnpm typecheck
pnpm dev
```

Open http://localhost:3000

## Required structure

```
aether-starter/
├── package.json              root scripts + packageManager
├── pnpm-workspace.yaml       packages/*, packages/tooling/*, hosts/*
├── turbo.json                dev, typecheck, build tasks
├── tsconfig.base.json        shared compiler baseline
├── .npmrc
├── .nvmrc
├── .gitignore
│
├── packages/
│   ├── core/                 @aether/core
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── src/index.ts      define.*, Result, SchemaNode
│   │
│   └── commerce/             example domain
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           ├── index.ts
│           └── quote/
│               ├── quote.page.ts
│               └── shipping.rule.ts
│
├── hosts/
│   └── web/                  thin web host (runnable)
│       ├── package.json
│       ├── tsconfig.json
│       └── src/
│           ├── server.ts     node:http entry
│           ├── index.ts
│           └── render.ts
│
└── packages/tooling/         configs (typescript, oxlint, vitest, …)
```

## Optional (placeholders)

```
hosts/desktop/                thin desktop host
hosts/mobile/                 thin mobile host
assets/                       brand assets
.github/                      issue + PR templates
```

## What runs today

| Command | Result |
|---------|--------|
| `pnpm install` | Workspace installs |
| `pnpm typecheck` | Typechecks core, commerce, host-web |
| `pnpm dev` | Starts web host on :3000 |

## Authoring surface

```ts
// packages/commerce/src/quote/shipping.rule.ts
import { define, ok } from "@aether/core";

export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  run(subtotalCents: number, threshold: number, fee: number) {
    return ok(subtotalCents >= threshold ? 0 : fee);
  },
});
```

```ts
// packages/commerce/src/quote/quote.page.ts
import { define } from "@aether/core";

export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view() {
    return { type: "column", children: [
      { type: "text", props: { value: "Shipping" } },
      { type: "text-input", props: { name: "subtotal" } },
      { type: "button", props: { label: "Get quote" } },
    ]};
  },
});
```

## Docs

Framework design: https://github.com/stackra-usr/aether
