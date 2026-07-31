"use client";

import { useId, useState, type FormEvent } from "react";
import { contact, isPlaceholder } from "@/data/profile";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Three fields, no backend.
 *
 * The site is a static page, so the form composes a message and hands it to
 * the visitor's own mail client. The button says what actually happens —
 * calling it "Send" would promise something this page cannot do.
 */
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const mailReady = !isPlaceholder(contact.email);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Add your name so Casper knows who is writing.";
    if (!email) nextErrors.email = "Add an email address so Casper can reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "That address is missing an @ or a domain.";
    if (!message) nextErrors.message = "Add a message, however short.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = form.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "mt-2 w-full border border-rule-strong bg-transparent px-3 py-3 text-[0.9375rem] text-ink placeholder:text-ink-55 focus-visible:border-forest";

  return (
    <form onSubmit={handleSubmit} noValidate className="measure-wide">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="label">
            Your name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id={`${id}-name-error`} role="alert" className="mt-2 text-[0.8125rem] text-ink">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="label">
            Your email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id={`${id}-email-error`} role="alert" className="mt-2 text-[0.8125rem] text-ink">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor={`${id}-message`} className="label">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={`${fieldClass} resize-y`}
        />
        {errors.message ? (
          <p id={`${id}-message-error`} role="alert" className="mt-2 text-[0.8125rem] text-ink">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={!mailReady}>
          Open email draft
        </button>
        <p className="text-[0.8125rem] text-ink-55">
          {mailReady
            ? "This opens the message in your own email app — nothing is stored on this site."
            : "Add an email address in data/profile.ts to switch this on."}
        </p>
      </div>
    </form>
  );
}
