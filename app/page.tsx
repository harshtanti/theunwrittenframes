import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatsBand from "@/components/StatsBand";
import Weddings from "@/components/Weddings";
import Manifesto from "@/components/Manifesto";
import FilmsStrip from "@/components/FilmsStrip";
import Reviews from "@/components/Reviews";
import SentenceForm from "@/components/SentenceForm";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <Hero />
      <StatsBand />
      <Weddings />
      <Manifesto />
      <FilmsStrip />
      <Reviews />
      <SentenceForm />
      <Faq />
      <Footer />
    </main>
  );
}
