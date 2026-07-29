"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function DeleteAccountForm() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const mailtoHref = `mailto:${site.supportEmail}?subject=${encodeURIComponent(
    "Account Deletion Request"
  )}&body=${encodeURIComponent(
    `Please delete my account and associated data.\n\nAccount email: ${email}\nReason (optional): ${reason || "N/A"}`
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
        <label htmlFor="email" className="mb-1 block text-sm text-muted">
          Account Email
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
        <label htmlFor="reason" className="mb-1 block text-sm text-muted">
          Reason (optional)
        </label>
        <textarea
          id="reason"
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full resize-none rounded-lg border border-outline bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary"
          placeholder="Let us know why you're leaving (optional)"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          required
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-1 accent-danger"
        />
        I understand this will permanently delete my account and all
        associated data, and this action cannot be undone.
      </label>

      <button
        type="submit"
        disabled={!confirmed}
        className="mt-2 rounded-full bg-danger px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Request Account Deletion
      </button>
    </form>
  );
}
