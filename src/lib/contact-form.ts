import { contactText } from "@/data/portfolio";

export type ContactValues = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContactValues: ContactValues = { name: "", email: "", message: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns one warning per field that is empty or invalid; an empty object means the form may be sent. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const email = values.email.trim();
  if (!values.name.trim()) errors.name = contactText.errors.name;
  if (!email) errors.email = contactText.errors.email;
  else if (!EMAIL_PATTERN.test(email)) errors.email = contactText.errors.emailInvalid;
  if (!values.message.trim()) errors.message = contactText.errors.message;
  return errors;
}
