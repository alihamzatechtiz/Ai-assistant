"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-outline bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Image src="/orb.svg" alt="" width={26} height={26} className="drop-shadow-[0_0_10px_rgba(0,212,255,0.6)]" />
          {site.name}
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-outline bg-surface/60 p-1 md:flex">
          {site.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted transition hover:bg-white/5 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden rounded-full bg-brand-gradient px-4 py-2 text-sm font-medium text-background transition hover:opacity-90 md:inline-block"
        >
          Get Started
        </Link>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-foreground mb-1.5" />
          <span className="block h-0.5 w-6 bg-foreground mb-1.5" />
          <span className="block h-0.5 w-6 bg-foreground" />
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-outline px-6 py-4 md:hidden">
          {site.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm text-muted hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 rounded-full bg-brand-gradient px-4 py-2 text-center text-sm font-medium text-background"
            onClick={() => setOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
