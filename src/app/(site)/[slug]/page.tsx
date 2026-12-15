import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPage, getPages } from "@/lib/content";

// Halaman SEO lokal (mis. /kaos-polos-bekasi), dikelola dari Admin > Konten Website
export async function generateStaticParams() {
  const pages = await getPages();
  return pages.length ? pages.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return {};
  return { title: page.title, description: page.meta_description ?? undefined, alternates: { canonical: `/${page.slug}` } };
}

export default async function SeoPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();

  const blocks = page.body.split(/\n{2,}/);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">{page.title}</h1>
      <div className="mt-8 space-y-4 text-lg leading-relaxed text-ink/80">
        {blocks.map((b, i) =>
          b.startsWith("## ") ? <h2 key={i} className="pt-4 text-2xl font-bold text-ink">{b.slice(3)}</h2> : <p key={i}>{b}</p>,
        )}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/order" className="rounded-full bg-accent px-6 py-3 font-semibold text-white">Order sekarang</Link>
        <Link href="/katalog" className="rounded-full border-2 border-ink px-6 py-3 font-semibold">Lihat katalog</Link>
      </div>
    </article>
  );
}
