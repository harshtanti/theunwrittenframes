import Link from "next/link";
import Reveal from "./Reveal";
import Frame from "./Frame";
import { MANIFESTO_IMAGES } from "@/lib/data";

export default function Manifesto() {
  return (
    <section className="border-y border-line bg-paper-2/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div className="md:sticky md:top-28 md:self-start">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
              Why unwritten
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] md:text-6xl">
              Guided by <em>feeling.</em>
              <br />
              Grounded in <em className="text-brass">craft.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink/70">
              We don&apos;t stage your day — we read it. Editorial portraits when
              you want them, invisible candids the rest of the time, and films
              cut like memory: nonlinear, musical, honest.
            </p>
            <Link
              href="/about-us"
              className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition hover:bg-brass hover:text-ink"
            >
              Know about us
            </Link>
          </Reveal>
        </div>
        <div className="flex flex-col gap-5">
          {MANIFESTO_IMAGES.map((src, i) => (
            <Reveal key={src} delay={i * 0.06}>
              <Frame
                src={src}
                alt="Wedding detail and portrait"
                rounded={i === 1 ? "rounded-3xl" : "arch"}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
