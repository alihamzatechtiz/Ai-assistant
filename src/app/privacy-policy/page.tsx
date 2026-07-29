import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy — AI Assistant",
  description: "How AI Assistant collects, uses, and protects your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        title="Privacy Policy"
        subtitle="Last updated: July 29, 2026"
      />

      <section className="mx-auto max-w-3xl px-6 py-16 text-muted">
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Overview</h2>
            <p className="mt-3 leading-relaxed">
              This Privacy Policy explains how {site.name} (&quot;we&quot;,
              &quot;us&quot;, or &quot;our&quot;) collects, uses, and protects
              information when you use our mobile application and related
              services (the &quot;App&quot;). By using the App, you agree to
              the collection and use of information as described in this
              policy.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Information We Collect
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>
                <span className="text-foreground">Account information:</span>{" "}
                such as your name, email address, and profile picture.
              </li>
              <li>
                <span className="text-foreground">Content you create:</span>{" "}
                voice recordings, photos, documents, and notes you capture
                within the App.
              </li>
              <li>
                <span className="text-foreground">Contacts:</span> if you choose
                to grant access, we import contact details to help you
                organize people within the App.
              </li>
              <li>
                <span className="text-foreground">Location data:</span> if you
                grant permission, we use your location to tag captures and
                provide location-aware features.
              </li>
              <li>
                <span className="text-foreground">Device information:</span>{" "}
                device type, operating system, and app usage data for
                diagnostics and improvement.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              How We Use Your Information
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>To provide, operate, and maintain the App&apos;s core features.</li>
              <li>To personalize your experience and improve our AI assistant.</li>
              <li>To communicate with you about updates, support, or changes to our services.</li>
              <li>To maintain the security and integrity of the App.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              How We Store and Protect Your Data
            </h2>
            <p className="mt-3 leading-relaxed">
              Your data is stored using secure, industry-standard
              infrastructure. Sensitive information, such as authentication
              tokens, is stored using secure on-device storage. We take
              reasonable technical and organizational measures to protect
              your information from unauthorized access, alteration, or
              disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Sharing of Information
            </h2>
            <p className="mt-3 leading-relaxed">
              We do not sell your personal information. We may share data
              with trusted service providers who help us operate the App
              (such as cloud storage and analytics providers), and only to
              the extent necessary to provide our services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">Your Rights</h2>
            <p className="mt-3 leading-relaxed">
              You may access, update, or delete your personal information at
              any time from within the App, or by visiting our{" "}
              <a
                href="/delete-account"
                className="text-primary-light underline underline-offset-4"
              >
                Delete Account
              </a>{" "}
              page.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Children&apos;s Privacy
            </h2>
            <p className="mt-3 leading-relaxed">
              The App is not intended for children under the age of 13, and
              we do not knowingly collect personal information from
              children.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Changes to This Policy
            </h2>
            <p className="mt-3 leading-relaxed">
              We may update this Privacy Policy from time to time. Any
              changes will be posted on this page with an updated revision
              date.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">Contact Us</h2>
            <p className="mt-3 leading-relaxed">
              If you have any questions about this Privacy Policy, please
              contact us at{" "}
              <a
                href={`mailto:${site.supportEmail}`}
                className="text-primary-light underline underline-offset-4"
              >
                {site.supportEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
