import { useState, type FormEvent } from "react";
import { CircleCheck, Send } from "lucide-react";
import { contactText } from "@/data/portfolio";
import {
  emptyContactValues,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact-form";
import { primaryButton } from "./buttonStyles";

const fieldClass =
  "mt-2 w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive";

export function ContactForm() {
  const { form } = contactText;
  const [values, setValues] = useState<ContactValues>(emptyContactValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  const update = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setSent(false);
  };

  // Nothing is sent anywhere: the form only confirms and clears itself.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(false);
      return;
    }
    setValues(emptyContactValues);
    setSent(true);
  };

  const errorText = (field: keyof ContactValues) =>
    errors[field] ? (
      <p id={`${field}-error`} role="alert" className="mt-2 text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium">
            {form.name}
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder={form.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="name-error"
            className={fieldClass}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium">
            {form.email}
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            maxLength={255}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder={form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="email-error"
            className={fieldClass}
          />
          {errorText("email")}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="text-sm font-medium">
          {form.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={1000}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="message-error"
          className={`${fieldClass} resize-y`}
        />
        {errorText("message")}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className={primaryButton}>
          <Send className="size-4" />
          {form.submit}
        </button>
        {sent && (
          <p role="status" className="inline-flex items-center gap-2 text-sm font-semibold text-star">
            <CircleCheck className="size-5" />
            {form.success}
          </p>
        )}
      </div>
    </form>
  );
}
