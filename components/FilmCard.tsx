"use client";

import { useRef, useState } from "react";

// Poster image that plays the 6s muted preview on hover (desktop) / tap (mobile).
export default function FilmCard({
  title,
  tag,
  sub,
  poster,
  preview,
  imgHeight = "h-[260px]",
}: {
  title: string;
  tag: string;
  sub: string;
  poster: string;
  preview: string;
  imgHeight?: string;
}) {
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => void vid.current?.play().catch(() => {});
  const stop = () => {
    vid.current?.pause();
  };
  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    // First tap on mobile: ensure data loads, then play (user gesture unlocks it)
    if (v.paused) {
      v.preload = "auto";
      v.load();
      void v.play().catch(() => {});
    } else v.pause();
  };
  return (
    <div
      className="relative cursor-pointer overflow-hidden"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") play();
      }}
      onPointerLeave={stop}
      onClick={toggle}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={title}
        loading="lazy"
        className={`${imgHeight} w-full object-cover transition-transform duration-700 group-hover:scale-105`}
      />
      <video
        ref={vid}
        src={preview}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          playing ? "opacity-100" : "opacity-0 md:group-hover:opacity-100"
        }`}
      />
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/55 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper backdrop-blur">
        {tag} · {sub}
      </span>
    </div>
  );
}
