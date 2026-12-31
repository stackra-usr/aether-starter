/**
 * Email validation rule.
 * Uses @aether/validation.
 */
import { define, ok, err } from "@aether/core";
import { isEmail } from "@aether/validation";

export const ValidateEmailRule = define.rule({
  owner: "auth",
  intent: "Validate email format.",
  /**
   * Validate email format.
   * @param email - Email to validate.
   * @returns Ok with email if valid, err otherwise.
   */
  run(email: string) {
    return isEmail(email) ? ok(email) : err("Invalid email");
  },
});
