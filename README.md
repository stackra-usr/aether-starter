<p align="center">
  <img src="assets/banner.jpg" alt="Aether Starter" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/stackra-usr/aether"><img src="https://img.shields.io/badge/Aether-docs-blue" alt="Docs" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <img src="https://img.shields.io/badge/license-MIT-lightgrey" alt="License: MIT" />
  <img src="https://img.shields.io/badge/status-starter-green" alt="Status" />
</p>

<p align="center">
  <strong>Starter for Aether</strong>
</p>

<p align="center">
  Write TypeScript. The backend owns logic and UI. Hosts only render.
</p>

---

Minimal starter for [Aether](https://github.com/stackra-usr/aether). Layout and conventions only — no runtime logic yet.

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
assets/                # brand assets
```

## Docs

Full design lives in the main repo:

- https://github.com/stackra-usr/aether

## Assets

| Asset | File |
|-------|------|
| Banner | [assets/banner.jpg](assets/banner.jpg) |
| Logo mark | [assets/logo-mark.jpg](assets/logo-mark.jpg) |
| Wordmark | [assets/wordmark.jpg](assets/wordmark.jpg) |
| Icon | [assets/icon.jpg](assets/icon.jpg) |
