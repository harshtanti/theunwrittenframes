import Link from "next/link";
import { NAV_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8 md:pt-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
          New Delhi · Worldwide
        </p>
        <p className="mt-4 font-serif text-[13vw] italic leading-none md:text-[7rem]">
          Unwritten<span className="text-brass">.</span>
        </p>
        <div className="mt-10 grid gap-10 border-t border-paper/15 pt-10 md:grid-cols-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">Studio</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">
              Luxury candid wedding photography & cinematic films. Photo + film,
              drone, albums.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[...NAV_LINKS, { label: "Reviews", href: "/testimonials" }, { label: "Work With Us", href: "/job" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="u-link text-paper/80 hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-paper/80">
              <li>hello@theunwrittenframes.in</li>
              <li>+91 98XXX XXXXX</li>
              <li>
                <Link href="https://www.instagram.com/theunwrittenframes" className="u-link">
                  @theunwrittenframes ↗
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">Begin</p>
            <Link
              href="/contact-us"
              className="mt-3 inline-block rounded-full bg-paper px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition hover:bg-brass"
            >
              Check your dates →
            </Link>
          </div>
        </div>
        <p className="mt-10 border-t border-paper/15 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
          © 2026 The Unwritten Frames · Inspired by ramitbatra.com, rebuilt original
        </p>
      </div>
    </footer>
  );
}
