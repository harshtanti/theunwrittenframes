"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import { FAQS } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">FAQ</p>
        <h2 className="mt-3 font-serif text-4xl md:text-6xl">
          All your <em>answers</em> here
        </h2>
      </Reveal>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-serif text-xl italic md:text-2xl">{f.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xl transition-transform duration-300 ${
                    isOpen ? "rotate-45 bg-ink text-paper" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 leading-relaxed text-ink/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
