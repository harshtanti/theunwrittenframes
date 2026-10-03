import Link from "next/link";
import Reveal from "./Reveal";
import Frame from "./Frame";
import { WEDDINGS, isPortrait } from "@/lib/data";

export default function Weddings({ limit = 4 }: { limit?: number }) {
  const items = WEDDINGS.slice(0, limit);
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-brass">
              Selected work
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-5xl leading-[1.0] md:text-7xl">
              Our <em className="text-brass">real</em> weddings
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink/60">
              Shot on location, cut with obsession. Every story below opens into a full gallery.
            </p>
          </div>
          <Link
            href="/real-weddings"
            className="group rounded-full border border-ink/20 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition hover:border-ink hover:bg-ink hover:text-paper"
          >
            See all weddings
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-12 md:gap-8">
        {items.map((w, i) => {
          const tall = isPortrait(w.image);
          return (
            <Reveal
              key={w.slug}
              delay={(i % 2) * 0.08}
              className={tall ? "md:col-span-5" : "md:col-span-7"}
            >
              <Link href={`/real-weddings/${w.slug}`} className="group block">
                <Frame src={w.image} alt={`${w.couple} — ${w.title}`} eager={i < 2}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-paper md:p-7">
                    <div>
                      <p className="font-serif text-2xl italic leading-tight md:text-[2rem]">
                        {w.couple}
                      </p>
                      <p className="mt-1 text-sm text-paper/75">{w.title}</p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-paper/65">
                        {w.city} · {w.year}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-paper/25 bg-paper/10 text-lg backdrop-blur transition-all duration-500 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
                      ↗
                    </span>
                  </div>
                </Frame>
                <span className="mt-4 block h-px w-full origin-left scale-x-0 bg-brass transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
