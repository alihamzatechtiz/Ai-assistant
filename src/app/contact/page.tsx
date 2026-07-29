import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — AI Assistant",
  description: "Get in touch with the AI Assistant team.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Questions, feedback, or support requests — we'd love to hear from you."
      />

      <section className="mx-auto max-w-2xl px-6 py-20">
        <div className="rounded-2xl border border-outline bg-surface/60 p-6 sm:p-8">
          <ContactForm />
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          You can also reach us directly at{" "}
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
