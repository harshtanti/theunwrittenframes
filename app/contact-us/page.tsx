import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SentenceForm from "@/components/SentenceForm";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import { CONTACT } from "@/lib/data";

export const metadata = { title: "Contact | The Unwritten Frames" };

export default function Page() {
  return (
    <main className="bg-paper text-ink">
      <Nav />
      <div className="mx-auto max-w-5xl px-5 pt-32 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-brass">Contact</p>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl">
            Tell us <em>everything.</em>
          </h1>
          <p className="mt-4 max-w-xl text-ink/70">
            Dates, city, events, guest count — the more detail, the sharper the proposal. We reply
            within 48 hours.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { k: "Email", v: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { k: "Phone / WhatsApp", v: CONTACT.phone, href: CONTACT.phoneHref },
            { k: "Instagram", v: "@theunwrittenframes", href: CONTACT.instagram },
          ].map((c) => (
            <Reveal key={c.k}>
              <a
                href={c.href}
                className="block rounded-3xl border border-line bg-paper-2/60 p-5 transition hover:border-brass"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">{c.k}</p>
                <p className="mt-2 font-serif text-lg italic">{c.v}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
      <SentenceForm />
      <Faq />
      <Footer />
    </main>
  );
}
