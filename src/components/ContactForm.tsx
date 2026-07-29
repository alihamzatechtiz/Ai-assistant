"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = `mailto:${site.supportEmail}?subject=${encodeURIComponent(
    `Message from ${name || "website visitor"}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${name || "N/A"} (${email || "no email provided"})`
  )}`;

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailtoHref;
      }}
    >
      <div>
        <label htmlFor="name" className="mb-1 block text-sm text-muted">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-outline bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm text-muted">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-outline bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm text-muted">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded-lg border border-outline bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
          placeholder="How can we help?"
        />
      </div>

      <button
        type="submit"
        className="mt-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
      >
        Send Message
      </button>
    </form>
  );
}
