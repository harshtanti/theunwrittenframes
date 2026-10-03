"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function SentenceForm() {
  const [sent, setSent] = useState(false);
  return (
    <section id="enquire" className="mx-auto max-w-5xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">
          Check availability
        </p>
        <h2 className="mt-3 font-serif text-4xl md:text-6xl">
          Hey there! <em>Let&apos;s write</em> your story.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        {sent ? (
          <div className="mt-10 rounded-3xl border border-line bg-paper-2/70 p-8 text-center">
            <p className="font-serif text-3xl italic">Thank you — we&apos;ll reply within 48 hours.</p>
            <p className="mt-3 text-ink/70">Peak dates go fast. Keep an eye on your inbox + spam.</p>
          </div>
        ) : (
          <form
            className="mt-10 font-serif text-2xl leading-[2] md:text-3xl"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            My name is{" "}
            <input required placeholder="your name" name="name" className="sentence-input w-48" /> and
            I&apos;m planning a{" "}
            <input placeholder="wedding / pre-wedding" name="event" className="sentence-input w-64" />{" "}
            in <input placeholder="city" name="city" className="sentence-input w-40" /> around{" "}
            <input type="date" required name="date" className="sentence-input" />. Reach me at{" "}
            <input
              required
              type="email"
              placeholder="you@email.com"
              name="email"
              className="sentence-input w-64 font-sans text-xl"
            />{" "}
            and <input required placeholder="+91 …" name="phone" type="tel" className="sentence-input w-44" />.
            <span className="mt-8 block">
              <button
                type="submit"
                className="rounded-full bg-ink px-8 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-paper transition hover:bg-brass hover:text-ink"
              >
                Request proposal →
              </button>
            </span>
          </form>
        )}
      </Reveal>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        Photo + film · Drone · Albums · 50% to reserve · Reply in 48 hrs
      </p>
    </section>
  );
}
