import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { getPages, getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/format";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, pages] = await Promise.all([getSettings(), getPages()]);
  const { brand, contact, social } = settings;

  const business = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: brand.name,
    description: settings.seo.description,
    url: siteUrl(),
    telephone: contact.whatsapp ? `+${contact.whatsapp.replace(/\D/g, "")}` : undefined,
    email: contact.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address,
      addressLocality: contact.city,
      addressRegion: contact.region,
      addressCountry: "ID",
    },
    areaServed: ["Bekasi", "Jakarta", "Cikarang", "Indonesia"],
    openingHours: contact.hours || undefined,
    hasMap: contact.maps_url || undefined,
    sameAs: [social.instagram, social.tiktok].filter(Boolean),
  };

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <JsonLd data={business} />
      <SiteHeader brand={brand.name} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} pages={pages} />
      <WhatsAppButton phone={contact.whatsapp} />
    </div>
  );
}
