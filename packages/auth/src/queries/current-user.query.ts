import { define } from "@aether/core";
import type { User } from "#contracts/user.contract";

export const CurrentUserQuery = define.query({
  owner: "auth",
  intent: "Get current user.",
  run(): User | null {
    return { id: "1", email: "user@example.com", name: "User" };
  },
});
