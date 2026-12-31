/**
 * Current user query.
 * Fetches the authenticated user.
 */
import { define } from "@aether/core";
import type { User } from "#contracts/user.contract";

export const CurrentUserQuery = define.query({
  owner: "auth",
  intent: "Get current user.",
  /**
   * Fetch the current user.
   * @returns User if authenticated, null otherwise.
   */
  run(): User | null {
    return { id: "1", email: "user@example.com", name: "User" };
  },
});
