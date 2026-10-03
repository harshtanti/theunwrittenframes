import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FilmsGrid, { FilmsIntro } from "@/components/FilmsGrid";

export const metadata = { title: "Films | The Unwritten Frames" };

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-32 md:px-8">
        <FilmsIntro />
        <div className="mt-8">
          <FilmsGrid />
        </div>
      </div>
      <Footer />
    </main>
  );
}
