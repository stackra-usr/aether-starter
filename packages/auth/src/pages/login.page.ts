/**
 * Login page.
 * User authentication form.
 */
import { define } from "@aether/core";
import type { LoginInput } from "#contracts/user.contract";

export const LoginPage = define.page({
  route: "/login",
  intent: "User login.",
  /**
   * Render the login form.
   * @param state - Current form state.
   * @returns Schema tree for the page.
   */
  view(state: Partial<LoginInput>) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Login" } },
        { type: "text-input", props: { name: "email", label: "Email", value: state.email } },
        { type: "text-input", props: { name: "password", label: "Password", type: "password" } },
        { type: "button", props: { label: "Sign in", action: "login" } },
      ],
    };
  },
});
