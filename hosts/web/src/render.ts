import type { SchemaNode } from "@aether/core";

export function render(node: SchemaNode): string {
  const children = (node.children ?? []).map(render).join("");
  return `<div data-aether-type="${node.type}">${children}</div>`;
}
