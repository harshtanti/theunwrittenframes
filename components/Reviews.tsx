import Reveal from "./Reveal";
import { TESTIMONIALS } from "@/lib/data";

export default function Reviews() {
  return (
    <section className="border-y border-line bg-paper-2/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
            Kind words
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-[1.02] md:text-6xl">
            Smiles and stories from <em>our couples</em>
          </h2>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <div className="mt-10 overflow-hidden">
          <div className="ticker-track flex w-max gap-5 px-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex gap-5" aria-hidden={dup === 1}>
                {TESTIMONIALS.map((t) => (
                  <figure
                    key={t.name + dup}
                    className="w-[320px] shrink-0 rounded-3xl border border-line bg-paper p-6 md:w-[380px]"
                  >
                    <blockquote className="font-serif text-lg italic leading-snug">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                      {t.name} · {t.meta}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
