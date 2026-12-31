import { define, ok, err } from "@aether/core";

export const ValidateEmailRule = define.rule({
  owner: "auth",
  intent: "Validate email format.",
  run(email: string) {
    const valid = email.includes("@") && email.includes(".");
    return valid ? ok(email) : err("Invalid email");
  },
});
