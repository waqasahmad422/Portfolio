"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { Icon } from "./icon";

type Status = { state: "idle" | "sending" | "success" | "error"; message: string };

const field =
  "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-brand";

/**
 * Sends through FormSubmit (site.formEndpoint) in the background.
 * "Send on WhatsApp" opens WhatsApp with the message already written.
 */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ state: "idle", message: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("_gotcha")) return; // a bot filled the hidden field
    data.delete("_gotcha");

    setStatus({ state: "sending", message: "Sending…" });
    try {
      const res = await fetch(site.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!res.ok) throw new Error(String(res.status));
      form.current?.reset();
      setStatus({ state: "success", message: "Thanks! Your message is on its way. I'll reply soon." });
    } catch {
      setStatus({ state: "error", message: `Couldn't send your message. Please email ${site.email} or use WhatsApp instead.` });
    }
  }

  function sendWhatsApp() {
    const el = form.current;
    if (!el || !el.reportValidity()) return;
    const d = new FormData(el);
    const text =
      `*New message from your portfolio*\n\n*Name:* ${d.get("name")}\n*Email:* ${d.get("email")}\n` +
      `*Subject:* ${d.get("subject")}\n\n${d.get("message")}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setStatus({ state: "success", message: "Opening WhatsApp… press Send there to deliver your message." });
  }

  return (
    <form ref={form} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className="text-sm font-semibold">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required minLength={2} placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="cf-email" className="text-sm font-semibold">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-subject" className="text-sm font-semibold">Subject</label>
        <input id="cf-subject" name="subject" type="text" required minLength={3} placeholder="e.g. Business website, MERN app, bug fix" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="text-sm font-semibold">Message</label>
        <textarea id="cf-message" name="message" required minLength={10} rows={6} placeholder="What are you building, and when do you need it?" className={`${field} resize-y`} />
      </div>

      {/* FormSubmit options */}
      <input type="hidden" name="_subject" value="New message from your portfolio" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      {/* Spam trap: hidden from people, bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-gotcha">Leave this empty</label>
        <input id="cf-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-on-brand transition-colors hover:bg-brand-strong disabled:opacity-60"
        >
          <Icon name="send" className="size-[1.1rem]" />
          {status.state === "sending" ? "Sending…" : "Send message"}
        </button>
        <button
          type="button"
          onClick={sendWhatsApp}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          <Icon name="whatsapp" className="size-[1.1rem]" />
          Send on WhatsApp
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`min-h-6 text-[0.95rem] font-medium sm:col-span-2 ${status.state === "error" ? "text-brand" : "text-ink"}`}
      >
        {status.message}
      </p>
    </form>
  );
}
