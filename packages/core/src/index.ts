// Aether core — authoring surface
// define.rule / define.page / define.query and Result live here.
export type Result<T, E = never> = { ok: true; value: T } | { ok: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export const define = {
  rule: <T>(spec: T) => spec,
  page: <T>(spec: T) => spec,
  query: <T>(spec: T) => spec,
  view: <T>(spec: T) => spec,
};

export type SchemaNode = {
  type: string;
  props?: Record<string, unknown>;
  children?: SchemaNode[];
};
