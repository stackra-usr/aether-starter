import { define } from "@aether/core";
import type { ContactFormState } from "#types/form.type";

export const ContactPage = define.page({
  route: "/contact",
  intent: "Contact form.",
  view(state: ContactFormState) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Contact" } },
        { type: "text-input", props: { name: "name", label: "Name", value: state.name } },
        { type: "text-input", props: { name: "email", label: "Email", value: state.email } },
        { type: "textarea", props: { name: "message", label: "Message", value: state.message } },
        { type: "button", props: { label: "Send" } },
      ],
    };
  },
});
