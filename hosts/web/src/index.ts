// Thin web host — maps SchemaNode types to DOM.
// No product logic lives here.
export type { SchemaNode } from "@aether/core";

export function render(node: import("@aether/core").SchemaNode): string {
  return `<div data-aether-type="${node.type}"></div>`;
}
