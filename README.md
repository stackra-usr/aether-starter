# Aether Starter

Template for an Aether project. One source. Thin hosts. Full monorepo skeleton.

![Aether](./assets/banner.jpg)

## CLI

The `aether` CLI is the entry point for every project. These are the commands and the experience they deliver.

### `aether new`

Create a new project from this template.

![aether new](./assets/cli/new.jpg)

```bash
aether new commerce
cd commerce
aether dev
```

### `aether dev`

Start the development server. All hosts come up. Changes rebuild instantly.

![aether dev](./assets/cli/dev.jpg)

```bash
aether dev
# web      http://localhost:3000
# desktop  ready
# mobile   ready
```

### `aether build`

Build for every target. Output lands in `dist/<target>`.

![aether build](./assets/cli/build.jpg)

```bash
aether build --targets web,desktop,mobile
```

### `aether add`

Add a new domain package. Scaffolded with `define.page` and `define.query` ready.

![aether add](./assets/cli/add.jpg)

```bash
aether add billing
```

## Commands

| Command | What it does |
|---------|--------------|
| `aether new <name>` | Create a project from this template |
| `aether dev` | Start all hosts and watch for changes |
| `aether build [--targets]` | Build for one or more targets |
| `aether add <package>` | Scaffold a new domain package |
| `aether check` | Typecheck and lint the workspace |
| `aether gen` | Generate host bindings from schema |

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
├── assets/                brand + CLI mockups
├── aether.config.ts       project config
├── pnpm-workspace.yaml
└── turbo.json
```

## Authoring

Every unit of behavior is a `define.*` call. Hosts only render.

```ts
export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  run(subtotalCents: number, threshold: number, fee: number) {
    return ok(subtotalCents >= threshold ? 0 : fee);
  },
});
```

```ts
export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view() {
    return column([
      text("Shipping"),
      textInput({ name: "subtotal" }),
      button("Get quote"),
    ]);
  },
});
```

## Getting started

```bash
pnpm install
pnpm typecheck
```

## Docs

See the [Aether repo](https://github.com/stackra-usr/aether) for the framework design.
