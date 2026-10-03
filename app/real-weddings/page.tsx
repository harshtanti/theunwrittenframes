import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Weddings from "@/components/Weddings";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Real Weddings | The Unwritten Frames" };

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-7xl px-5 pb-4 pt-32 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Archive</p>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl">
            Real <em>weddings</em>
          </h1>
          <p className="mt-4 max-w-xl text-ink/70">
            Every gallery below is a full story — replace these placeholders with your Instagram
            selects to launch.
          </p>
        </Reveal>
      </div>
      <Weddings limit={6} />
      <Footer />
    </main>
  );
}
