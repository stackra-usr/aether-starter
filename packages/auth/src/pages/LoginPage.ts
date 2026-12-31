/**
 * Login page.
 */
import type { SchemaNode } from "@aether/contracts";

export const LoginPage = {
  route: "/login",
  intent: "User login form.",
  view(): SchemaNode {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Login" } },
        { type: "text-input", props: { name: "email", label: "Email" } },
        { type: "text-input", props: { name: "password", label: "Password" } },
        { type: "button", props: { label: "Sign In" } },
      ],
    };
  },
};
