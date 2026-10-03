import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Work With Us | The Unwritten Frames" };

const ROLES = [
  { title: "Wedding Photographer", type: "Full-time · Delhi", desc: "Candid-first shooter, 50+ weddings. Placeholder — replace with real JD." },
  { title: "Cinematographer / Editor", type: "Full-time · Hybrid", desc: "Premiere + DaVinci storyteller for teasers and features. Placeholder JD." },
  { title: "Freelance Second Shooter", type: "Per-event", desc: "On-call pool for peak season. Placeholder JD." },
];

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 pt-32 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Studio</p>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl">
            Work <em>with us</em>
          </h1>
          <p className="mt-4 max-w-xl text-ink/70">
            Small team, high bar. Send portfolio + Instagram + two wedding galleries you&apos;re
            proud of.
          </p>
        </Reveal>
        <div className="grid gap-5 py-12">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line p-6 md:p-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-brass">{r.type}</p>
                  <p className="mt-2 font-serif text-2xl italic md:text-3xl">{r.title}</p>
                  <p className="mt-2 max-w-xl text-sm text-ink/70">{r.desc}</p>
                </div>
                <a
                  href="mailto:hello@theunwrittenframes.in?subject=Application"
                  className="rounded-full bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition hover:bg-brass hover:text-ink"
                >
                  Apply →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
