"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS } from "@/lib/data";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-paper/80 backdrop-blur-xl border-b border-line"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="leading-none">
            <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              The
            </span>
            <span className="block font-serif text-xl italic md:text-2xl">
              Unwritten Frames
            </span>
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="u-link font-mono text-[11px] uppercase tracking-[0.2em] text-ink/80 hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact-us"
              className="rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition hover:bg-brass hover:text-ink"
            >
              Check dates
            </Link>
          </div>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line md:hidden"
          >
            <span className="h-px w-5 bg-ink" />
            <span className="h-px w-5 bg-ink" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-coal/95 px-6 py-6 text-paper backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl italic">Unwritten Frames</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 text-xl"
              >
                ×
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-5">
              {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((l, i) => (
                <motion.div
                  key={l.href + l.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-4xl italic hover:text-brass"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <p className="mt-auto font-mono text-[11px] uppercase tracking-[0.25em] text-paper/60">
              Stories never written — only felt
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
