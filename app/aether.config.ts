import { define } from "@aether/core";

export default define.app({
  name: "example",
  packages: ["@example/commerce", "@example/auth", "@example/billing"],
  targets: ["web", "desktop", "mobile"],
});
