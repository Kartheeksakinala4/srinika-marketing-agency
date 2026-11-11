"use client";

import { useId, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { SITE, whatsappLink } from "@/content/site";

/**
 * Lead/contact form posting to Web3Forms (https://web3forms.com).
 *
 * The access key comes from NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY (set it in Vercel → Settings →
 * Environment Variables). Web3Forms keys are designed to be used client-side: the key only lets
 * someone submit to your inbox, it cannot read submissions.
 */

export type LeadField = {
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  autoComplete?: string;
};

type Props = {
  fields: LeadField[];
  submitLabel: string;
  successMessage: string;
  /** Email subject so you can tell which form a lead came from. */
  subject: string;
  theme?: "light" | "dark";
  className?: string;
  buttonClassName?: string;
};

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export function LeadForm({ fields, submitLabel, successMessage, subject, theme = "light", className = "", buttonClassName = "" }: Props) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never fill this hidden field.
    if (data.get("botcheck")) return;

    if (!ACCESS_KEY) {
      setStatus("error");
      setError("The form is not configured yet. Please contact us on WhatsApp or by phone.");
      return;
    }

    setStatus("sending");
    setError("");
    const payload: Record<string, string> = {
      access_key: ACCESS_KEY,
      subject,
      from_name: SITE.name + " website",
      page: typeof window !== "undefined" ? window.location.href : "",
    };
    for (const f of fields) payload[f.label] = String(data.get(f.name) ?? "").trim();
    const email = fields.find((f) => f.type === "email");
    if (email) payload.email = String(data.get(email.name) ?? "").trim();

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) throw new Error(json.message || "Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Sorry, something went wrong sending your message. Please try again or contact us on WhatsApp.");
    }
  }

  const dark = theme === "dark";
  const labelCls = `mb-2 block text-[14px] font-medium ${dark ? "text-page" : "text-ink"}`;
  const inputCls = `w-full rounded-md border px-4 py-3 text-[14px] outline-none transition-colors placeholder:text-[#8a889f] focus:border-primary ${
    dark ? "border-transparent bg-[#e5e5eb] text-ink" : "border-[#d5d4dd] bg-[#e5e5eb] text-ink"
  }`;

  if (status === "success") {
    return (
      <div role="status" className={`rounded-xl p-6 whitespace-pre-line ${dark ? "bg-white/10 text-page" : "bg-white text-ink"} ${className}`}>
        {successMessage}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className={className} aria-describedby={error ? `${id}-error` : undefined}>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="space-y-[22px]">
        {fields.map((f) => {
          const fid = `${id}-${f.name}`;
          return (
            <div key={f.name}>
              <label htmlFor={fid} className={labelCls}>
                {f.label}
                {f.required && "*"}
              </label>
              {f.type === "textarea" ? (
                <textarea id={fid} name={f.name} required={f.required} placeholder={f.placeholder} rows={4} className={`${inputCls} resize-y`} />
              ) : (
                <input
                  id={fid}
                  name={f.name}
                  type={f.type ?? "text"}
                  required={f.required}
                  placeholder={f.placeholder}
                  autoComplete={f.autoComplete}
                  className={inputCls}
                />
              )}
            </div>
          );
        })}
      </div>

      {status === "error" && (
        <p id={`${id}-error`} role="alert" className={`mt-4 text-[14px] ${dark ? "text-[#ffb4b4]" : "text-[#b42318]"}`}>
          {error}{" "}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline">
            Chat on WhatsApp
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={`mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-[14px] font-medium text-white shadow-button transition-all hover:bg-primary-hover hover:shadow-button-hover disabled:opacity-70 ${buttonClassName}`}
      >
        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {status === "sending" ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}
