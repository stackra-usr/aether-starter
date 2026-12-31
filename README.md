# Aether Starter

Example package and unified app for an Aether project.

![Aether](./assets/banner.jpg)

Framework packages live in the [Aether repo](https://github.com/stackra-usr/aether).

## Structure

```
aether-starter/
├── packages/
│   └── example/              your domain package
│       ├── package.json
│       └── src/
│           ├── index.ts
│           ├── quote.page.ts
│           └── shipping.rule.ts
│
├── apps/
│   └── example/              unified app (one source, all targets)
│       ├── package.json
│       └── src/
│           └── server.ts
│
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## What lives where

| This repo | Aether repo |
|-----------|-------------|
| `packages/example` — your domain | `@aether/core` |
| `apps/example` — your app | `@aether/host-web` |
| | `@aether/host-desktop` |
| | `@aether/host-mobile` |
| | tooling packages |

## CLI

The `aether` CLI scaffolds and runs projects.

### `aether new`

```bash
aether new commerce
cd commerce
aether dev
```

![aether new](./assets/cli/new.jpg)

### `aether dev`

```bash
aether dev
# web      http://localhost:3000
# desktop  ready
# mobile   ready
```

![aether dev](./assets/cli/dev.jpg)

### `aether build`

```bash
aether build --targets web,desktop,mobile
```

![aether build](./assets/cli/build.jpg)

### `aether add`

```bash
aether add billing
```

![aether add](./assets/cli/add.jpg)

## Commands

| Command | What it does |
|---------|--------------|
| `aether new <name>` | Create a project from this template |
| `aether dev` | Start all hosts and watch for changes |
| `aether build [--targets]` | Build for one or more targets |
| `aether add <package>` | Scaffold a new domain package |

## Run

```bash
pnpm install
pnpm typecheck
pnpm dev
```

Open http://localhost:3000

## Authoring

```ts
// packages/example/src/shipping.rule.ts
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
// packages/example/src/quote.page.ts
import { define } from "@aether/core";

export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view() {
    return {
      type: "column",
      children: [
        { type: "text", props: { value: "Shipping" } },
        { type: "text-input", props: { name: "subtotal" } },
        { type: "button", props: { label: "Get quote" } },
      ],
    };
  },
});
```

## Docs

Framework: https://github.com/stackra-usr/aether
