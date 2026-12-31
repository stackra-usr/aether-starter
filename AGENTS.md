# Aether Starter

Example package and unified app. Framework packages come from `@aether/*`.

## What it is

This is a starter for an Aether project. It contains one domain package and one unified app. Framework code (`@aether/core`, hosts, tooling) lives in the [aether repo](https://github.com/stackra-usr/aether).

## Rules

1. **Import from `@aether/*`.** Do not copy framework code.
2. **Domain logic lives in `packages/*`.** Pages, rules, queries.
3. **The app in `apps/*` wires packages and starts hosts.** No product logic in the app.
4. **`define.*` is the only authoring surface.**
5. **Same code runs on all targets.** Web, desktop, mobile.

## Structure

```
packages/example/   domain package
apps/example/       unified app
```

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

## Docs

Framework docs: https://github.com/stackra-usr/aether/tree/main/docs
