/**
 * App configuration.
 * Declares packages and targets for the unified app.
 */
import { define } from "@aether/core";

export default define.app({
  /** App name. */
  name: "example",
  /** Domain packages to wire. */
  packages: ["@example/commerce", "@example/auth", "@example/billing"],
  /** Target platforms. */
  targets: ["web", "desktop", "mobile"],
});
