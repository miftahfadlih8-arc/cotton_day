import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts, getSettings } from "@/lib/content";
import { ColorSwatches } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { rupiah, siteUrl, waLink } from "@/lib/format";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.length ? products.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/katalog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} Bekasi`,
    description: `${p.name}${p.material ? ` bahan ${p.material}` : ""}. ${p.description}`.slice(0, 160),
    alternates: { canonical: `/katalog/${p.slug}` },
    openGraph: { images: p.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: PageProps<"/katalog/[slug]">) {
  const { slug } = await params;
  const [p, settings] = await Promise.all([getProduct(slug), getSettings()]);
  if (!p) notFound();

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images,
    brand: { "@type": "Brand", name: settings.brand.name },
    material: p.material ?? undefined,
    color: p.colors.join(", "),
    url: `${siteUrl()}/katalog/${p.slug}`,
    ...(p.base_price > 0 && {
      offers: {
        "@type": "Offer", priceCurrency: "IDR", price: p.base_price, availability: "https://schema.org/InStock",
        eligibleQuantity: { "@type": "QuantitativeValue", minValue: p.min_order },
      },
    }),
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
      <JsonLd data={productLd} />
      <div className="grid gap-3">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-sand">
          {p.images[0] ? <Image src={p.images[0]} alt={p.name} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            : <div className="flex h-full items-center justify-center text-8xl font-black text-ink/10">T</div>}
        </div>
        {p.images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {p.images.slice(1, 5).map((src) => (
              <div key={src} className="relative aspect-square overflow-hidden rounded-xl bg-sand">
                <Image src={src} alt={p.name} fill sizes="12vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
      <div>
        <nav className="text-sm text-ink/60"><Link href="/katalog">Katalog</Link> / {p.name}</nav>
        <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{p.name}</h1>
        <p className="mt-4 text-lg text-ink/80">{p.description}</p>
        <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-white p-5 text-sm">
          {p.material && <div><dt className="text-ink/60">Bahan</dt><dd className="font-semibold">{p.material}</dd></div>}
          {p.gsm && <div><dt className="text-ink/60">Gramasi</dt><dd className="font-semibold">{p.gsm} gsm</dd></div>}
          <div><dt className="text-ink/60">Ukuran</dt><dd className="font-semibold">{p.sizes.join(", ")}</dd></div>
          <div><dt className="text-ink/60">Minimal order</dt><dd className="font-semibold">{p.min_order} pcs</dd></div>
          <div className="col-span-2"><dt className="mb-1 text-ink/60">Warna</dt><dd><ColorSwatches colors={p.colors} max={20} /></dd></div>
        </dl>
        <p className="mt-6 text-xl font-bold">{p.base_price > 0 ? `Mulai ${rupiah(p.base_price)}/pcs` : "Harga sesuai jumlah & desain"}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/order?produk=${p.slug}`} className="rounded-full bg-accent px-6 py-3 font-semibold text-white">Order produk ini</Link>
          {settings.contact.whatsapp && (
            <a href={waLink(settings.contact.whatsapp, `Halo COTTONDAY, saya mau tanya ${p.name}.`)}
              className="rounded-full border-2 border-ink px-6 py-3 font-semibold">Tanya via WhatsApp</a>
          )}
        </div>
      </div>
    </div>
  );
}
