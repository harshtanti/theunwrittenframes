import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StatsBand from "@/components/StatsBand";
import { AWARDS, SERVICES } from "@/lib/data";

export const metadata = { title: "About | The Unwritten Frames" };

const TEAM = [
  { name: "Founder · Photo Director", bio: "Leads every wedding personally and edits every gallery. Placeholder bio — replace with founder story from Drive/interview." },
  { name: "Film Director", bio: "Cuts teasers that feel like trailers and features that feel like memory. Placeholder bio." },
  { name: "Style & Production", bio: "Pre-wedding concepts, styling, albums and on-day calm. Placeholder bio." },
];

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 pt-32 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Studio</p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.02] md:text-7xl">
            We shoot the day <em>as it felt.</em>
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink/70">
            The Unwritten Frames is a full studio — photography, film, drone and albums under one
            creative director. Small enough to stay invisible, large enough for 500-guest
            destination weddings.
          </p>
        </Reveal>
        <div className="grid gap-5 py-14 md:grid-cols-3">
          {TEAM.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <div className="h-full rounded-3xl border border-line bg-paper-2/60 p-6">
                <p className="font-serif text-2xl italic">{t.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{t.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <StatsBand />

      <div className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">What we do</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">
            One studio, <em>every frame</em>
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="rounded-3xl border border-line p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">
                  0{i + 1}
                </p>
                <p className="mt-2 font-serif text-2xl italic">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="border-t border-line bg-paper-2/60">
        <div className="mx-auto max-w-5xl px-5 py-16 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Honours</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Press & <em>awards</em>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-ink/60">
              Placeholders — paste real features here when the Drive + bio arrive.
            </p>
          </Reveal>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {AWARDS.map((a) => (
              <div key={a.year + a.title} className="flex items-baseline justify-between gap-4 py-5">
                <p className="font-serif text-xl italic md:text-2xl">{a.title}</p>
                <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {a.year} · {a.org}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
