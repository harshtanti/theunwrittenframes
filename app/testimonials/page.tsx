import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { TESTIMONIALS } from "@/lib/data";

export const metadata = { title: "Reviews | The Unwritten Frames" };

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 pt-32 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Reviews</p>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl">
            Loved by <em>couples</em>
          </h1>
          <p className="mt-4 max-w-xl text-ink/70">
            Placeholder quotes in the studio voice — replace with real Drive testimonials + Google
            review links.
          </p>
        </Reveal>
        <div className="grid gap-5 py-12 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.06}>
              <figure className="h-full rounded-3xl border border-line bg-paper-2/60 p-7">
                <div className="font-mono text-[10px] tracking-[0.3em] text-brass">★★★★★</div>
                <blockquote className="mt-3 font-serif text-xl italic leading-snug">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                  {t.name} · {t.meta}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
