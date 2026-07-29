import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Features — AI Assistant",
  description: "Explore everything AI Assistant can do for you.",
};

const featureGroups = [
  {
    category: "Capture",
    items: [
      {
        title: "Voice Notes",
        description:
          "Record audio memos on the go and have them transcribed and organized instantly.",
      },
      {
        title: "Photo Capture",
        description:
          "Use your camera to capture moments, receipts, or whiteboards and turn them into notes.",
      },
      {
        title: "Document Scanning",
        description:
          "Scan documents directly from your camera for quick digitization.",
      },
    ],
  },
  {
    category: "Organize",
    items: [
      {
        title: "Smart Notes",
        description:
          "Everything you capture is automatically structured and easy to search later.",
      },
      {
        title: "Contacts Sync",
        description:
          "Import your contacts so AI Assistant can help you keep track of people and conversations.",
      },
      {
        title: "Location Tagging",
        description:
          "Captures are tagged with location context so you always remember where something happened.",
      },
    ],
  },
  {
    category: "Assist",
    items: [
      {
        title: "AI Conversations",
        description:
          "Chat naturally with your assistant to retrieve notes, get reminders, or ask questions.",
      },
      {
        title: "Secure by Design",
        description:
          "Your data is stored securely, with sensitive information protected using secure storage.",
      },
      {
        title: "Cross-Device Sync",
        description:
          "Access your notes and history from anywhere, always up to date.",
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div>
      <PageHeader
        title="Features"
        subtitle="Everything AI Assistant does to help you capture, organize, and remember what matters."
      />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col gap-16">
          {featureGroups.map((group) => (
            <div key={group.category}>
              <h2 className="text-xl font-semibold tracking-tight text-primary-light">
                {group.category}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {group.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-outline bg-surface/60 p-6 transition hover:border-primary/40 hover:bg-surface"
                  >
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
