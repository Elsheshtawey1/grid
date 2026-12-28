"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Check, Copy, Loader2, Send } from "lucide-react";
import { site } from "@/content/site";
import type { Dictionary } from "@/dictionaries";
import { cn } from "@/lib/cn";

type FieldName = "name" | "email" | "phone" | "subject" | "message";
type Fields = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error" | "mailto";

const emptyFields: Fields = { name: "", email: "", phone: "", subject: "", message: "" };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Fields, dict: Dictionary): Errors {
  const errors: Errors = {};
  const messages = dict.form.errors;

  if (!values.name.trim()) errors.name = messages.name;
  else if (values.name.trim().length < 2) errors.name = messages.nameShort;

  if (!values.email.trim()) errors.email = messages.email;
  else if (!emailPattern.test(values.email.trim())) errors.email = messages.emailInvalid;

  const digits = values.phone.replace(/[^\d]/g, "");
  if (!values.phone.trim()) errors.phone = messages.phone;
  else if (digits.length < 8 || digits.length > 15) errors.phone = messages.phoneInvalid;

  if (!values.subject.trim()) errors.subject = messages.subject;

  if (!values.message.trim()) errors.message = messages.message;
  else if (values.message.trim().length < 20) errors.message = messages.messageShort;

  return errors;
}

function composeMessage(values: Fields): string {
  return [
    `${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    "",
    values.message,
  ].join("\n");
}

type InquiryFormProps = {
  dict: Dictionary;
};

export function InquiryForm({ dict }: InquiryFormProps) {
  const [values, setValues] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const endpoint = useMemo(() => (process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT ?? "").trim(), []);
  const composed = useMemo(
    () => `To: ${site.email}\nSubject: ${values.subject}\n\n${composeMessage(values)}`,
    [values],
  );

  const update = (field: FieldName) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (errors[field]) {
      const nextErrors = validate(next, dict);
      setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
    }
    if (status === "error" || status === "mailto") setStatus("idle");
  };

  const onBlur = (field: FieldName) => () => {
    const nextErrors = validate(values, dict);
    setErrors((current) => ({ ...current, [field]: nextErrors[field] }));
  };

  const focusFirstError = (nextErrors: Errors) => {
    const order: FieldName[] = ["name", "email", "phone", "subject", "message"];
    const first = order.find((field) => nextErrors[field]);
    if (!first) return;
    const element = document.getElementById(`inquiry-${first}`);
    if (element instanceof HTMLElement) element.focus();
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values, dict);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    // No endpoint configured: hand the message to the visitor's mail client.
    // Nothing is submitted by the site, and the UI says so.
    if (!endpoint) {
      const subject = `${values.subject} — ${values.name}`;
      const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        composeMessage(values),
      )}`;
      window.location.href = href;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, source: "grid-website" }),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      setStatus("success");
      setValues(emptyFields);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fieldClass = (field: FieldName) =>
    cn(
      "h-12 w-full border bg-white px-4 text-sm text-navy outline-none transition-all duration-200 placeholder:text-body/50",
      errors[field]
        ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/15"
        : "border-line hover:border-navy/30 focus:border-navy focus:ring-2 focus:ring-navy/10",
    );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-describedby="inquiry-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-name" className="eyebrow text-navy/60">
            {dict.form.name} <span aria-hidden className="text-gold">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={update("name")}
            onBlur={onBlur("name")}
            placeholder={dict.form.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
            className={fieldClass("name")}
          />
          {errors.name ? (
            <p id="inquiry-name-error" className="text-xs text-red-600">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-email" className="eyebrow text-navy/60">
            {dict.form.email} <span aria-hidden className="text-gold">*</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            dir="ltr"
            required
            value={values.email}
            onChange={update("email")}
            onBlur={onBlur("email")}
            placeholder={dict.form.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inquiry-email-error" : undefined}
            className={fieldClass("email")}
          />
          {errors.email ? (
            <p id="inquiry-email-error" className="text-xs text-red-600">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-phone" className="eyebrow text-navy/60">
            {dict.form.phone} <span aria-hidden className="text-gold">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            required
            value={values.phone}
            onChange={update("phone")}
            onBlur={onBlur("phone")}
            placeholder={dict.form.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "inquiry-phone-error" : undefined}
            className={fieldClass("phone")}
          />
          {errors.phone ? (
            <p id="inquiry-phone-error" className="text-xs text-red-600">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="inquiry-subject" className="eyebrow text-navy/60">
            {dict.form.subject} <span aria-hidden className="text-gold">*</span>
          </label>
          <input
            id="inquiry-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={update("subject")}
            onBlur={onBlur("subject")}
            placeholder={dict.form.subjectPlaceholder}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "inquiry-subject-error" : undefined}
            className={fieldClass("subject")}
          />
          {errors.subject ? (
            <p id="inquiry-subject-error" className="text-xs text-red-600">
              {errors.subject}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="inquiry-message" className="eyebrow text-navy/60">
          {dict.form.message} <span aria-hidden className="text-gold">*</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={6}
          required
          value={values.message}
          onChange={update("message")}
          onBlur={onBlur("message")}
          placeholder={dict.form.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
          className={cn(
            "w-full resize-y border bg-white px-4 py-3 text-sm leading-relaxed text-navy outline-none transition-all duration-200 placeholder:text-body/50",
            errors.message
              ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/15"
              : "border-line hover:border-navy/30 focus:border-navy focus:ring-2 focus:ring-navy/10",
          )}
        />
        {errors.message ? (
          <p id="inquiry-message-error" className="text-xs text-red-600">
            {errors.message}
          </p>
        ) : null}
      </div>

      <p id="inquiry-note" className="text-xs text-body">
        {dict.form.requiredHint} {dict.form.note}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 items-center gap-2.5 bg-navy px-8 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_4px_14px_rgba(16,43,73,0.16)] transition-all duration-300 hover:bg-gold hover:text-navy hover:shadow-[0_6px_20px_rgba(245,180,0,0.25)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60 rtl:tracking-normal"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
              {dict.form.sending}
            </>
          ) : (
            <>
              <Send aria-hidden className="h-3.5 w-3.5" />
              {dict.form.submit}
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "success" ? (
          <div className="mt-2 flex gap-3 border border-emerald-200 bg-emerald-50 p-4">
            <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <div>
              <p className="text-sm font-semibold text-emerald-900">{dict.form.successTitle}</p>
              <p className="mt-1 text-sm text-emerald-800">{dict.form.successBody}</p>
            </div>
          </div>
        ) : null}

        {status === "error" ? (
          <div role="alert" className="mt-2 flex gap-3 border border-red-200 bg-red-50 p-4">
            <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
            <div>
              <p className="text-sm font-semibold text-red-900">{dict.form.errorTitle}</p>
              <p className="mt-1 text-sm text-red-800">{dict.form.errorBody}</p>
            </div>
          </div>
        ) : null}

        {status === "mailto" ? (
          <div className="mt-2 border border-line bg-mist p-4">
            <p className="text-sm font-semibold text-navy">{dict.form.mailtoTitle}</p>
            <p className="mt-1 text-sm leading-relaxed text-body">{dict.form.mailtoBody}</p>
            <p className="mt-3 text-sm text-body">
              {dict.form.mailtoFallback}{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-navy underline decoration-gold decoration-2 underline-offset-2">
                {site.email}
              </a>
            </p>
            <button
              type="button"
              onClick={copyDetails}
              className="mt-4 inline-flex h-9 items-center gap-2 border border-navy/20 px-4 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white rtl:tracking-normal"
            >
              <Copy aria-hidden className="h-3.5 w-3.5" />
              {copied ? dict.form.copied : dict.form.copy}
            </button>
          </div>
        ) : null}
      </div>
    </form>
  );
}
