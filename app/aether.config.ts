/**
 * Aether app definition.
 * Imports config and declares the app.
 */
import { define } from "@aether/core";
import { app, targets, packages } from "./config";

export default define.app({
  name: app.name,
  packages: packages.enabled,
  targets: targets.enabled,
});
