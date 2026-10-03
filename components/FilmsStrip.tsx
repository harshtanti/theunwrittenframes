import Link from "next/link";
import Reveal from "./Reveal";
import FilmCard from "./FilmCard";
import { FILMS } from "@/lib/data";

export default function FilmsStrip() {
  return (
    <section className="overflow-hidden bg-coal py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl font-serif text-4xl leading-[1.02] md:text-6xl">
              Films that feel like <em className="text-brass">memory</em>
            </h2>
            <Link
              href="/films"
              className="rounded-full border border-paper/25 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition hover:bg-paper hover:text-ink"
            >
              All films →
            </Link>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-8">
          {FILMS.map((f) => (
            <article
              key={f.title}
              className="group w-[78vw] shrink-0 snap-center overflow-hidden rounded-3xl bg-white/5 sm:w-[420px]"
            >
              <FilmCard
                title={f.title}
                tag={f.tag}
                sub={f.year}
                poster={f.poster}
                preview={f.preview}
              />
              <p className="px-5 py-4 font-serif text-xl italic">{f.title}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
