import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-paper px-6 text-center text-ink">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">404 — unwritten page</p>
      <h1 className="mt-4 font-serif text-6xl italic md:text-8xl">Lost frame.</h1>
      <p className="mt-4 max-w-md text-ink/70">
        This story was never written. Let&apos;s get you back to the real weddings.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper transition hover:bg-brass hover:text-ink"
      >
        Back home →
      </Link>
    </main>
  );
}
