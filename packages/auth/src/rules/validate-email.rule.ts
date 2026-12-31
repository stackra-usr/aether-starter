/**
 * Email validation rule.
 * Checks email format.
 */
import { define, ok, err } from "@aether/core";

export const ValidateEmailRule = define.rule({
  owner: "auth",
  intent: "Validate email format.",
  /**
   * Validate email format.
   * @param email - Email to validate.
   * @returns Ok with email if valid, err otherwise.
   */
  run(email: string) {
    const valid = email.includes("@") && email.includes(".");
    return valid ? ok(email) : err("Invalid email");
  },
});
