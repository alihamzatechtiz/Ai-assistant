import Link from "next/link";

const features = [
  {
    title: "Voice & Audio Capture",
    description:
      "Record voice notes and let Life AI transcribe and organize them automatically.",
  },
  {
    title: "Photo & Document Scanning",
    description:
      "Snap photos or scan documents and turn them into searchable, structured notes.",
  },
  {
    title: "Smart Contacts",
    description:
      "Import contacts and let your assistant keep track of who's who and what matters.",
  },
  {
    title: "Location-Aware",
    description:
      "Tag captures with places automatically so context is never lost.",
  },
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
          Your personal AI assistant, everywhere you are.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-white/60">
          Life AI helps you capture, organize, and remember what matters —
          from voice notes and photos to contacts and places — all in one
          intelligent assistant.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
          >
            Get in Touch
          </Link>
          <Link
            href="/features"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium transition hover:bg-white/10"
          >
            Explore Features
          </Link>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-semibold tracking-tight md:text-3xl">
            Built to help you remember everything
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 p-6 transition hover:border-white/20"
              >
                <h3 className="text-lg font-medium">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/60">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-20 text-center">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Ready to get started?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Download Life AI and let your personal assistant handle the rest.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Contact Us
        </Link>
      </section>
    </div>
  );
}
