import Link from "next/link";
import GlowRing from "@/components/GlowRing";
import ImagePanel from "@/components/ImagePanel";
import ModuleCard from "@/components/ModuleCard";
import StatBlock from "@/components/StatBlock";

const modules = [
  {
    label: "Voice Capture",
    color: "primary" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.6">
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0" />
        <path d="M12 18v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Smart Notes",
    color: "secondary" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7B61FF" strokeWidth="1.6">
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Contacts",
    color: "tertiary" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="1.6">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Locations",
    color: "primary" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.6">
        <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
];

const stats = [
  { value: "50,000+", label: "Notes captured", color: "primary" as const },
  { value: "24/7", label: "Always available", color: "secondary" as const },
  { value: "3", label: "Capture modes", color: "tertiary" as const },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-grid relative overflow-hidden border-b border-outline px-6 py-20 text-center md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl">
          <span className="rounded-full border border-outline bg-surface px-4 py-1.5 text-xs font-medium text-primary-light">
            Your intelligent companion
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Your personal <span className="text-gradient">AI Assistant</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Capture, organize, and remember what matters — from voice notes
            and photos to contacts and places — all in one intelligent
            assistant.
          </p>

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {modules.map((m) => (
              <ModuleCard key={m.label} label={m.label} icon={m.icon} color={m.color} />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-brand-gradient px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
            >
              Get in Touch
            </Link>
            <Link
              href="/features"
              className="rounded-full border border-outline px-6 py-3 text-sm font-medium transition hover:border-primary hover:text-primary-light"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      {/* Intersection statement */}
      <section className="border-b border-outline px-6 py-20 text-center">
        <h2 className="mx-auto max-w-3xl text-2xl font-semibold tracking-tight md:text-4xl">
          AI Assistant sits at the intersection of{" "}
          <span className="text-gradient">capture, memory, and context.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Smarter living with an assistant that adapts to how you actually
          work and remember.
        </p>
      </section>

      {/* Alternating panels */}
      <section className="border-b border-outline px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-20">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-primary-light">
                Voice & Audio
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Speak it, and it&apos;s remembered.
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                Record voice notes on the go and have them transcribed,
                structured, and organized instantly. No typing, no friction —
                just talk, and your assistant handles the rest.
              </p>
            </div>
            <ImagePanel color="primary" />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="order-2 md:order-1">
              <ImagePanel color="secondary" />
            </div>
            <div className="order-1 md:order-2">
              <p className="text-sm font-medium uppercase tracking-wide text-secondary-light">
                Photos & Documents
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Snap it, and it&apos;s searchable.
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                Capture receipts, whiteboards, and documents with your camera.
                AI Assistant turns them into structured, searchable notes you
                can find in seconds.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-tertiary-light">
                Contacts & Places
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Every person, every place, in context.
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                Import your contacts and let location-aware tagging keep
                everything you capture connected to who and where it
                happened.
              </p>
            </div>
            <ImagePanel color="tertiary" />
          </div>
        </div>
      </section>

      {/* Glow ring "listening" hero */}
      <section className="bg-grid relative overflow-hidden border-b border-outline px-6 py-24 text-center">
        <GlowRing size={280} />
        <p className="mt-8 text-sm font-medium text-primary-light">Listening…</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
          Experience AI Assistant
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          An assistant with an ever-growing, adaptive ability to anticipate
          your needs — here to help you capture and recall your life.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full border border-outline bg-surface px-6 py-3 text-sm font-medium transition hover:border-primary hover:text-primary-light"
        >
          Press to Start
        </Link>
      </section>

      {/* Stats */}
      <section className="border-b border-outline px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            Numbers that define us
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <StatBlock key={s.label} value={s.value} label={s.label} color={s.color} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-grid relative overflow-hidden px-6 py-20 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-secondary/10 blur-[100px]" />
        <div className="relative">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Download AI Assistant and let your personal assistant handle the
            rest.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-brand-gradient px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
