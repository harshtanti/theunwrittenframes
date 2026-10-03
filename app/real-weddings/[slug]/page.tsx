import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Frame from "@/components/Frame";
import SentenceForm from "@/components/SentenceForm";
import { WEDDINGS, getWedding, isPortrait } from "@/lib/data";

export function generateStaticParams() {
  return WEDDINGS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = getWedding(slug);
  if (!w) return { title: "Wedding | The Unwritten Frames" };
  return { title: `${w.couple} — ${w.title} | The Unwritten Frames` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = getWedding(slug);
  if (!w) notFound();

  const tall = isPortrait(w.image);
  const others = WEDDINGS.filter((x) => x.slug !== slug);

  return (
    <main className="bg-paper text-ink">
      <Nav />

      {/* ── title block (Ramit rhythm: headline first) ── */}
      <div className="mx-auto max-w-5xl px-5 pt-32 text-center md:pt-40">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-brass">
            {w.city} · {w.year} · {w.season}
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl leading-[1.02] md:text-7xl">
            {w.couple} <em className="text-brass">— {w.title}</em>
          </h1>
        </Reveal>
      </div>

      {/* ── hero: full composition, never cropped ── */}
      <Reveal className="mx-auto mt-10 max-w-7xl px-5 md:px-8">
        {tall ? (
          <div className="relative overflow-hidden rounded-3xl bg-coal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={w.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-[0.55]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={w.image}
              alt={`${w.couple} — ${w.title}`}
              className="relative mx-auto max-h-[86vh] w-auto max-w-full object-contain"
            />
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={w.image} alt={`${w.couple} — ${w.title}`} className="max-h-[86vh] w-full object-cover" />
          </div>
        )}
      </Reveal>

      {/* ── editorial story ── */}
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <Reveal className="md:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-brass">The story</p>
          <p className="mt-5 font-serif text-2xl italic leading-snug md:text-[2rem] md:leading-[1.3]">
            {w.story}
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-ink/65">
            Every frame below is from the real day — no staging, no reshoots. Photographed and
            filmed by The Unwritten Frames studio team, edited in our signature warm cinematic grade.
          </p>
        </Reveal>
        <Reveal delay={0.08} className="md:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-line">
            <p className="border-b border-line bg-paper-2/70 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
              Vendor credits
            </p>
            <dl>
              {[
                ["Couple", w.couple],
                ["Venue", w.venue],
                ["Photography", "The Unwritten Frames"],
                ["Films", "The Unwritten Frames"],
                ["Decor", "On request"],
                ["MUA", "On request"],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex items-baseline justify-between gap-4 px-6 py-3.5 text-sm ${i % 2 ? "bg-paper-2/40" : ""}`}
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{k}</dt>
                  <dd className="text-right font-serif italic">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      {/* ── gallery: editorial rhythm, orientation-aware ── */}
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {w.gallery.slice(1).map((src, i) => (
            <Reveal key={src} className={isPortrait(src) ? "" : "md:col-span-2"}>
              <Frame src={src} alt={`${w.couple} — frame ${i + 2}`} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* ── more stories: snap carousel like Ramit's wedding cards ── */}
      <div className="mt-20 border-t border-line bg-paper-2/50 py-16 md:mt-28 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-4xl md:text-6xl">
                More <em className="text-brass">stories</em>
              </h2>
              <Link href="/real-weddings" className="u-link hidden font-mono text-[11px] uppercase tracking-[0.25em] md:block">
                All weddings →
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:px-8">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/real-weddings/${o.slug}`}
                className="group w-[70vw] shrink-0 snap-center sm:w-[340px]"
              >
                <Frame src={o.image} alt={`${o.couple} — ${o.title}`} />
                <p className="mt-3 font-serif text-xl italic">{o.couple}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                  {o.city} · {o.year}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>

      <SentenceForm />
      <Footer />
    </main>
  );
}
