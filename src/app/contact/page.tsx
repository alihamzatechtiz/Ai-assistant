import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Life AI",
  description: "Get in touch with the Life AI team.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Questions, feedback, or support requests — we'd love to hear from you."
      />

      <section className="mx-auto max-w-2xl px-6 py-20">
        <ContactForm />

        <p className="mt-10 text-center text-sm text-white/50">
          You can also reach us directly at{" "}
          <a
            href={`mailto:${site.supportEmail}`}
            className="text-white underline underline-offset-4"
          >
            {site.supportEmail}
          </a>
        </p>
      </section>
    </div>
  );
}
