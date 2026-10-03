"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { HERO_IMAGE } from "@/lib/data";

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section ref={ref} className="grain relative flex min-h-[96svh] items-end overflow-hidden bg-coal text-paper">
      <motion.div style={{ scale: bgScale }} className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_IMAGE}
          alt="Indian wedding couple at golden hour"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30" />

      <motion.div style={{ opacity: fade, y: contentY }} className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-36 md:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-paper/70">
          Unwritten · Unposed · Unforgettable
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
          {["Stories never", "written, only", "felt."].map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                variants={line}
                initial="hidden"
                animate="show"
                custom={i}
              >
                {i === 2 ? <em className="text-brass">{l}</em> : l}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href="/portfolio"
            className="group rounded-full bg-paper px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition hover:bg-brass"
          >
            Explore portfolio
            <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/films"
            className="rounded-full border border-paper/40 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition hover:border-paper hover:bg-paper/10"
          >
            Watch films
          </Link>
          <span className="ml-1 hidden font-mono text-[11px] uppercase tracking-[0.25em] text-paper/60 md:inline">
            ~ The Unwritten Frames
          </span>
        </div>
        <div className="mt-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
          <span className="block h-8 w-px animate-pulse bg-paper/50" />
          Scroll for the stories
        </div>
      </motion.div>
    </section>
  );
}
