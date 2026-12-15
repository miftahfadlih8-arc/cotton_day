import Link from "next/link";
import type { Page, Settings } from "@/lib/types";
import { waLink } from "@/lib/format";

export function SiteFooter({ settings, pages }: { settings: Settings; pages: Page[] }) {
  const { brand, contact, social } = settings;
  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-g3 py-g5 md:grid-cols-[1.618fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-extrabold">{brand.name}</p>
          <p className="mt-2 text-sm text-cream/70">{brand.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold">Kontak</p>
          <address className="space-y-1 not-italic text-cream/80">
            <p>{contact.address}</p>
            {contact.maps_url && <p><a href={contact.maps_url} target="_blank" rel="noopener" className="underline">Petunjuk arah (Google Maps)</a></p>}
            {contact.hours && <p>{contact.hours}</p>}
            {contact.whatsapp && <p><a href={waLink(contact.whatsapp)} className="underline">WhatsApp</a></p>}
            {contact.email && <p><a href={`mailto:${contact.email}`} className="underline">{contact.email}</a></p>}
            {social.instagram && <p><a href={social.instagram} className="underline">Instagram</a></p>}
            {social.tiktok && <p><a href={social.tiktok} className="underline">TikTok</a></p>}
          </address>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold">Layanan</p>
          <ul className="space-y-1 text-cream/80">
            {pages.filter((p) => p.published).map((p) => (
              <li key={p.slug}><Link href={`/${p.slug}`} className="hover:underline">{p.title.split(":")[0]}</Link></li>
            ))}
            <li><Link href="/katalog" className="hover:underline">Katalog bahan</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-cream/10 py-4 text-center text-xs text-cream/50">
        © <Year /> {brand.name}. Bekasi, Indonesia.
      </p>
    </footer>
  );
}

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
