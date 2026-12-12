"use client";

import { useState } from "react";

type TypeKey = "job" | "3d" | "web" | "automation" | "other";
type Labels = {
  name: string;
  email: string;
  type: string;
  types: Record<TypeKey, string>;
  message: string;
  send: string;
  sending: string;
  sent: string;
  error: string;
  required: string;
  invalidEmail: string;
};

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-text placeholder:text-muted/50 focus:border-accent focus:outline-none";

export default function ContactForm({ labels, fallbackEmail }: { labels: Labels; fallbackEmail: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = labels.required;
    if (!data.email?.trim()) next.email = labels.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = labels.invalidEmail;
    if (!data.message?.trim()) next.message = labels.required;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const clear = (name: string) => errors[name] && setErrors((e) => ({ ...e, [name]: "" }));

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-mono text-xs text-muted">{labels.name}</span>
          <input name="name" autoComplete="name" className={field} onChange={() => clear("name")} aria-invalid={!!errors.name} />
          {errors.name && <span className="mt-1 block text-sm text-[#E5786D]">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="mb-2 block font-mono text-xs text-muted">{labels.email}</span>
          <input name="email" type="email" autoComplete="email" className={field} onChange={() => clear("email")} aria-invalid={!!errors.email} />
          {errors.email && <span className="mt-1 block text-sm text-[#E5786D]">{errors.email}</span>}
        </label>
      </div>

      <fieldset>
        <legend className="mb-2 font-mono text-xs text-muted">{labels.type}</legend>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(labels.types) as TypeKey[]).map((key, i) => (
            <label key={key} className="cursor-pointer">
              <input type="radio" name="type" value={key} defaultChecked={i === 0} className="peer sr-only" />
              <span className="block rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-bg peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                {labels.types[key]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block font-mono text-xs text-muted">{labels.message}</span>
        <textarea name="message" rows={6} className={field} onChange={() => clear("message")} aria-invalid={!!errors.message} />
        {errors.message && <span className="mt-1 block text-sm text-[#E5786D]">{errors.message}</span>}
      </label>

      {/* Campo trampa contra bots: los humanos no lo ven */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-accent px-6 py-3 font-mono text-sm text-bg transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? labels.sending : labels.send}
        </button>
        <p role="status" className="text-sm">
          {status === "sent" && <span className="text-[#5FB37A]">{labels.sent}</span>}
          {status === "error" && (
            <span className="text-[#E5786D]">
              {labels.error}{" "}
              <a href={`mailto:${fallbackEmail}`} className="underline">
                {fallbackEmail}
              </a>
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
