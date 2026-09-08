"use client";

import { useState } from "react";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";
type Field = { name: string; label: string; type?: string; required?: boolean; rows?: number; placeholder?: string; options?: string[] };

const input =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/35 focus:border-green focus:outline-none focus:ring-2 focus:ring-green/15";

export default function SimpleForm({
  fields,
  subject,
  submitLabel,
  successTitle,
  successBody,
}: {
  fields: Field[];
  subject: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // No form service configured yet: hand the message to WhatsApp instead.
    if (!site.formAccessKey) {
      const body = `${subject}\n\n` + fields.map((f) => `${f.label}: ${data[f.name] || "-"}`).join("\n");
      window.location.href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: site.formAccessKey, subject, ...data }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-green-pale p-10 text-center">
        <h2 className="display text-4xl text-green">{successTitle}</h2>
        <p className="mt-3 text-ink/75">{successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="mb-2 block text-sm font-semibold text-ink">
            {f.label}
            {!f.required && <span className="font-normal text-ink/50"> (optional)</span>}
          </label>
          {f.options ? (
            <select id={f.name} name={f.name} required={f.required} className={input} defaultValue="">
              <option value="" disabled>Choose one</option>
              {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : f.rows ? (
            <textarea id={f.name} name={f.name} rows={f.rows} required={f.required} placeholder={f.placeholder} className={input} />
          ) : (
            <input id={f.name} name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} className={input} />
          )}
        </div>
      ))}

      <button type="submit" disabled={status === "sending"} className="btn-green disabled:opacity-50">
        {status === "sending" ? "Sending…" : submitLabel}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-700">
          That did not send. Please call {site.phoneDisplay} instead.
        </p>
      )}
    </form>
  );
}
