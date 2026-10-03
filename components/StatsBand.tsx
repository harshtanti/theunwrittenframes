import Reveal from "./Reveal";
import { STATS } from "@/lib/data";

export default function StatsBand() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="px-6 py-8 text-center md:py-10">
            <p className="font-serif text-4xl italic md:text-5xl">
              {s.value.includes("★") ? (
                <>
                  4.9<span className="text-brass">★</span>
                </>
              ) : (
                s.value
              )}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
      <div className="overflow-hidden border-t border-line py-3">
        <div className="ticker-track flex w-max gap-10 whitespace-nowrap px-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
          {[0, 1].map((n) => (
            <span key={n} className="flex gap-10" aria-hidden={n === 1}>
              {["Candid", "Editorial", "Cinematic Films", "Drone", "Albums", "Destination"].map((t) => (
                <span key={t}>
                  {t} <span className="ml-8 text-brass">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
