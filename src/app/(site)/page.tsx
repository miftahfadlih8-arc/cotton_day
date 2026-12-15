import Link from "next/link";
import { getPortfolio, getProducts, getSections, getSettings } from "@/lib/content";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { waLink } from "@/lib/format";
import { OrderForm } from "./order/order-form";
import { Hero } from "@/components/hero";
import { FeatureIcon } from "@/components/feature-icon";
import { Reveal } from "@/components/reveal";
import { PortfolioCarousel } from "@/components/portfolio-carousel";

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

export default async function Home() {
  const [sections, products, portfolio, settings] = await Promise.all([
    getSections(), getProducts(), getPortfolio(), getSettings(),
  ]);
  const hero = sections.hero;
  const usp = sections.usp;
  const how = sections.how_to_order;
  const faq = sections.faq;
  const cta = sections.cta;
  const faqItems = ((faq?.data as { items?: Faq[] })?.items) ?? [];

  return (
    <>
      {hero?.published !== false && <Hero hero={hero} portfolio={portfolio} />}

      {usp?.published !== false && usp && (
        <section className="bg-ink py-g5 md:py-g6 text-cream">
          <div className="mx-auto max-w-6xl px-g3">
            <Reveal><h2 className="text-g2 font-extrabold tracking-tight">{usp.title}</h2></Reveal>
            <div className="mt-g4 grid gap-g3 sm:grid-cols-2 lg:grid-cols-4">
              {((usp.data as { items?: Item[] }).items ?? []).map((i, idx) => (
                <Reveal key={i.title} delay={idx * 120} className="flex items-start gap-g2 rounded-2xl bg-cream/5 p-g3 ring-1 ring-cream/10 transition duration-300 hover:-translate-y-1 hover:bg-cream/10 hover:ring-accent/40">
                  <FeatureIcon title={i.title} index={idx} />
                  <div>
                    <h3 className="text-lg font-bold leading-tight text-accent">{i.title}</h3>
                    <p className="mt-g1 text-cream/80">{i.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="katalog" className="mx-auto max-w-6xl px-g3 py-g5 md:py-g6">
        <Reveal className="flex items-end justify-between gap-g3">
          <div>
            <h2 className="text-g2 font-extrabold tracking-tight">Pilihan bahan</h2>
            <p className="mt-2 text-ink/70">Pilih bahan dan warna, lalu kirim desain Anda.</p>
          </div>
          <Link href="/katalog" className="hidden font-semibold text-accent sm:block">Semua katalog →</Link>
        </Reveal>
        <div className="mt-g4 grid gap-g3 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p, i) => <Reveal key={p.id} delay={(i % 3) * 120}><ProductCard product={p} /></Reveal>)}
        </div>
      </section>

      {how?.published !== false && how && (
        <section id="cara-order" className="bg-sand py-g5 md:py-g6">
          <div className="mx-auto max-w-6xl px-g3">
            <Reveal>
              <h2 className="text-g2 font-extrabold tracking-tight">{how.title}</h2>
              {how.subtitle && <p className="mt-2 text-ink/70">{how.subtitle}</p>}
            </Reveal>
            <ol className="mt-g4 grid gap-g3 sm:grid-cols-2 lg:grid-cols-4">
              {((how.data as { steps?: Item[] }).steps ?? []).map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 120} className="rounded-2xl bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 font-bold">{s.title}</h3>
                  <p className="mt-1 text-ink/70">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {portfolio.length > 0 && (
        <section className="overflow-hidden py-g5 md:py-g6">
          <Reveal className="mx-auto mb-g4 flex max-w-6xl items-end justify-between gap-g3 px-g3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Portofolio</p>
              <h2 className="mt-g1 text-g2 font-extrabold tracking-tight md:text-g3">Hasil produksi kami.</h2>
            </div>
            <Link href="/portofolio" className="hidden font-semibold text-accent sm:block">Lihat semua →</Link>
          </Reveal>
          <Reveal><PortfolioCarousel items={portfolio.slice(0, 10)} /></Reveal>
        </section>
      )}

      <section id="order" className="bg-ink py-g5 md:py-g6">
        <div className="mx-auto max-w-4xl px-g3">
          <Reveal>
            <h2 className="text-g2 font-extrabold tracking-tight text-cream md:text-g3">Minta penawaran harga.</h2>
            <p className="mb-8 mt-2 text-lead text-cream/70">Gratis dan tanpa komitmen. Kami balas lewat WhatsApp.</p>
          </Reveal>
          <OrderForm products={products} whatsapp={settings.contact.whatsapp} />
        </div>
      </section>

      {faq?.published !== false && faqItems.length > 0 && (
        <section id="faq" className="mx-auto max-w-3xl px-g3 py-g5 md:py-g6">
          <JsonLd data={{
            "@context": "https://schema.org", "@type": "FAQPage",
            mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }} />
          <Reveal><h2 className="text-g2 font-extrabold tracking-tight">{faq?.title}</h2></Reveal>
          <div className="mt-6 divide-y divide-ink/10 rounded-2xl bg-white">
            {faqItems.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="mr-2 text-accent group-open:hidden">+</span>
                  <span className="mr-2 hidden text-accent group-open:inline">−</span>{f.q}
                </summary>
                <p className="mt-2 text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-ink/10">
        <div className="mx-auto grid max-w-6xl items-center gap-g4 px-g3 py-g5 md:grid-cols-[1fr_1.618fr] md:py-g6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Lokasi workshop</p>
            <h2 className="mt-g2 text-g2 font-extrabold tracking-tight">Datang & lihat bahan langsung</h2>
          </div>
          <div className="rounded-2xl bg-white p-g4">
            <p className="text-lead font-semibold">{settings.contact.address}</p>
            {settings.contact.hours && <p className="mt-g1 text-ink/70">{settings.contact.hours}</p>}
            <div className="mt-g3 flex flex-wrap gap-g2">
              {settings.contact.maps_url && (
                <a href={settings.contact.maps_url} target="_blank" rel="noopener"
                  className="rounded-full bg-ink px-g4 py-g2 font-semibold text-cream hover:bg-accent">Buka di Google Maps</a>
              )}
              {settings.contact.whatsapp && (
                <a href={waLink(settings.contact.whatsapp, "Halo COTTONDAY, saya mau mampir ke workshop.")}
                  className="rounded-full border border-ink/30 px-g4 py-g2 font-semibold hover:border-ink">Janjian via WhatsApp</a>
              )}
            </div>
          </div>
        </div>
      </section>

      {cta?.published !== false && cta && (
        <section className="mx-auto mb-16 max-w-6xl px-g3">
          <div className="rounded-3xl bg-accent px-8 py-12 text-center text-white">
            <h2 className="text-g2 font-extrabold tracking-tight">{cta.title}</h2>
            {cta.subtitle && <p className="mx-auto mt-3 max-w-xl text-white/90">{cta.subtitle}</p>}
            {settings.contact.whatsapp && (
              <a href={waLink(settings.contact.whatsapp, "Halo COTTONDAY, saya mau konsultasi order kaos.")}
                className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-semibold text-ink">Konsultasi via WhatsApp</a>
            )}
          </div>
        </section>
      )}
    </>
  );
}
