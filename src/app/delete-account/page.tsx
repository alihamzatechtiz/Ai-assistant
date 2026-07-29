import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import DeleteAccountForm from "@/components/DeleteAccountForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Account — AI Assistant",
  description: "Request deletion of your AI Assistant account and data.",
};

export default function DeleteAccountPage() {
  return (
    <div>
      <PageHeader
        title="Delete Your Account"
        subtitle="We're sorry to see you go. Submit a request below and we'll permanently delete your account and data."
      />

      <section className="mx-auto max-w-2xl px-6 py-20">
        <div className="mb-10 rounded-2xl border border-outline bg-surface/60 p-6">
          <h2 className="text-lg font-medium">What gets deleted</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Your account profile and login credentials</li>
            <li>Notes, voice recordings, photos, and documents you&apos;ve captured</li>
            <li>Imported contacts and location tags</li>
            <li>Any subscription or purchase history associated with your account</li>
          </ul>
          <p className="mt-4 text-sm text-muted">
            Deletion requests are processed within 30 days. Some information
            may be retained where required by law or for legitimate business
            purposes (e.g. fraud prevention).
          </p>
        </div>

        <div className="rounded-2xl border border-outline bg-surface/60 p-6 sm:p-8">
          <DeleteAccountForm />
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Prefer email? Send your request directly to{" "}
          <a
            href={`mailto:${site.supportEmail}`}
            className="text-primary-light underline underline-offset-4"
          >
            {site.supportEmail}
          </a>
        </p>
      </section>
    </div>
  );
}
