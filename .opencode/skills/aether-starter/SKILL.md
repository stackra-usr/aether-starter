---
name: aether-starter
description: Use when working on an Aether project. Covers packages/example, apps/example, and define.* authoring.
---

# Aether Starter

Example package and unified app. Framework packages come from `@aether/*`.

## When to use

- Adding domain packages
- Working on the unified app
- Writing `define.*` code

## Structure

```
packages/example/   domain package
apps/example/       unified app
```

## Rules

1. Import from `@aether/core`. Do not copy framework code.
2. Domain logic lives in `packages/*`.
3. The app in `apps/*` wires packages and starts hosts.
4. Same `define.*` code runs on all targets.

## Authoring

```ts
import { define, ok } from "@aether/core";

export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  run(subtotalCents: number, threshold: number, fee: number) {
    return ok(subtotalCents >= threshold ? 0 : fee);
  },
});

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

## Commands

```bash
pnpm install
pnpm typecheck
pnpm dev
```
