/**
 * User badge widget.
 * Shows the current user's name.
 */
import { define } from "@aether/core";
import type { User } from "#contracts/user.contract";

export const UserBadge = define.widget({
  owner: "auth",
  intent: "Show user name.",
  /**
   * Render the user badge.
   * @param user - Current user or null.
   * @returns Badge schema node.
   */
  view(user: User | null) {
    return {
      type: "badge",
      props: { value: user?.name ?? "Guest" },
    };
  },
});
