import { define } from "@aether/core";
import type { User } from "#contracts/user.contract";

export const UserBadge = define.widget({
  owner: "auth",
  intent: "Show user name.",
  view(user: User | null) {
    return {
      type: "badge",
      props: { value: user?.name ?? "Guest" },
    };
  },
});
