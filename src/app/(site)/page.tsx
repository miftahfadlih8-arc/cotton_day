import Link from "next/link";
import Image from "next/image";
import { getPortfolio, getProducts, getSections, getSettings } from "@/lib/content";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { waLink } from "@/lib/format";
import { OrderForm } from "./order/order-form";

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
  const heroData = (hero?.data ?? {}) as { cta_primary?: string; cta_secondary?: string; badges?: string[] };
  const faqItems = ((faq?.data as { items?: Faq[] })?.items) ?? [];

  return (
    <>
      {hero?.published !== false && (
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                {hero?.title ?? "Kaos polos & custom Bekasi"}
              </h1>
              {hero?.subtitle && <p className="mt-5 text-lg text-ink/70">{hero.subtitle}</p>}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/order" className="rounded-full bg-accent px-6 py-3 font-semibold text-white hover:brightness-95">
                  {heroData.cta_primary ?? "Order sekarang"}
                </Link>
                <Link href="/katalog" className="rounded-full border-2 border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-cream">
                  {heroData.cta_secondary ?? "Lihat katalog"}
                </Link>
              </div>
              {heroData.badges && (
                <ul className="mt-8 flex flex-wrap gap-2 text-sm">
                  {heroData.badges.map((b) => <li key={b} className="rounded-full bg-sand px-3 py-1">✓ {b}</li>)}
                </ul>
              )}
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
              {hero?.image_url ? (
                <Image src={hero.image_url} alt={hero.title ?? "COTTONDAY"} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-ink/30">
                  <span className="text-8xl font-black">T</span>
                  <span className="text-sm">Foto produk dari Admin &gt; Konten Website</span>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {usp?.published !== false && usp && (
        <section className="bg-ink py-16 text-cream">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-extrabold">{usp.title}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {((usp.data as { items?: Item[] }).items ?? []).map((i) => (
                <div key={i.title} className="rounded-2xl bg-cream/5 p-6">
                  <h3 className="text-lg font-bold text-accent">{i.title}</h3>
                  <p className="mt-2 text-cream/80">{i.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="katalog" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold">Pilihan bahan</h2>
            <p className="mt-2 text-ink/70">Pilih bahan dan warna, lalu kirim desain Anda.</p>
          </div>
          <Link href="/katalog" className="hidden font-semibold text-accent sm:block">Semua katalog →</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {how?.published !== false && how && (
        <section id="cara-order" className="bg-sand py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-extrabold">{how.title}</h2>
            {how.subtitle && <p className="mt-2 text-ink/70">{how.subtitle}</p>}
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {((how.data as { steps?: Item[] }).steps ?? []).map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 font-bold">{s.title}</h3>
                  <p className="mt-1 text-ink/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {portfolio.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex items-end justify-between">
            <h2 className="text-3xl font-extrabold">Hasil produksi kami</h2>
            <Link href="/portofolio" className="font-semibold text-accent">Lihat semua →</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {portfolio.slice(0, 8).map((p) => (
              <figure key={p.id} className="overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-square bg-sand">
                  {p.images[0] && <Image src={p.images[0]} alt={p.title} fill sizes="25vw" className="object-cover" />}
                </div>
                <figcaption className="p-3 text-sm font-semibold">{p.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section id="order" className="bg-ink py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-extrabold text-cream">Minta penawaran harga</h2>
          <p className="mb-8 mt-2 text-cream/70">Gratis dan tanpa komitmen. Kami balas lewat WhatsApp.</p>
          <OrderForm products={products} whatsapp={settings.contact.whatsapp} />
        </div>
      </section>

      {faq?.published !== false && faqItems.length > 0 && (
        <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
          <JsonLd data={{
            "@context": "https://schema.org", "@type": "FAQPage",
            mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }} />
          <h2 className="text-3xl font-extrabold">{faq?.title}</h2>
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

      {cta?.published !== false && cta && (
        <section className="mx-auto mb-16 max-w-6xl px-4">
          <div className="rounded-3xl bg-accent px-8 py-12 text-center text-white">
            <h2 className="text-3xl font-extrabold">{cta.title}</h2>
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
