/**
 * Login page.
 */
import { column, heading, textInput, button, section } from "@aether/ui";
import type { SchemaNode } from "@aether/contracts";

export const LoginPage = {
  route: "/login",
  intent: "User login form.",
  view(): SchemaNode {
    return column(
      heading("Login"),
      section(
        textInput("email", "Email"),
        textInput("password", "Password"),
      ),
      button("Sign In", "login", "primary"),
    );
  },
};
