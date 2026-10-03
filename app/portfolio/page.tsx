import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Frame from "@/components/Frame";
import { WEDDINGS } from "@/lib/data";

export const metadata = { title: "Portfolio | The Unwritten Frames" };

export default function Page() {
  const frames = WEDDINGS.flatMap((w) => w.gallery.map((src) => ({ src, couple: w.couple })));
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-7xl px-5 pt-32 md:px-8 md:pt-40">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-brass">Portfolio</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] md:text-7xl">
            Frames we <em>love</em>
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-ink/60">
            {frames.length} frames from {WEDDINGS.length} recent stories — every one shown whole,
            never cropped.
          </p>
        </Reveal>
        <div className="mt-12 columns-2 gap-5 pb-24 md:columns-3">
          {frames.map(({ src, couple }, i) => (
            <Reveal key={src} className="mb-5 break-inside-avoid">
              <Frame src={src} alt={`${couple} — portfolio frame`} rounded={i % 5 === 0 ? "arch" : "rounded-3xl"} />
            </Reveal>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
