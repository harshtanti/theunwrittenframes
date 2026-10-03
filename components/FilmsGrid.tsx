"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import FilmCard from "./FilmCard";
import { FILMS, FILM_TAGS } from "@/lib/data";

export default function FilmsGrid() {
  const [tag, setTag] = useState("All");
  const items = tag === "All" ? FILMS : FILMS.filter((f) => f.tag === tag);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {FILM_TAGS.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            className={`rounded-full border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition ${
              tag === t ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((f) => (
            <motion.article
              layout
              key={f.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="group overflow-hidden rounded-3xl border border-line bg-paper-2/50"
            >
              <FilmCard
                title={f.title}
                tag={f.tag}
                sub={f.runtime}
                poster={f.poster}
                preview={f.preview}
                imgHeight="h-[240px]"
              />
              <div className="flex items-center justify-between px-5 py-4">
                <p className="font-serif text-lg italic">{f.title}</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{f.year}</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {items.length === 0 && (
        <p className="pb-20 text-ink/60">No films under this tag yet — Drive selects will fill this.</p>
      )}
    </div>
  );
}

export function FilmsIntro() {
  return (
    <Reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Motion</p>
      <h1 className="mt-3 font-serif text-5xl md:text-7xl">
        Wedding <em>films</em>
      </h1>
      <p className="mt-4 max-w-xl text-ink/70">
        Teasers, sangeet cuts and feature films — hover any card to preview. Full cuts move to
        Vimeo / Mux when ready; previews are served locally from <code className="mx-1 rounded bg-ink/5 px-1">public/work/films/</code>.
      </p>
    </Reveal>
  );
}
