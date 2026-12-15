import Link from "next/link";

const links = [
  { href: "/katalog", label: "Katalog" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/#cara-order", label: "Cara Order" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader({ brand }: { brand: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-g3 py-3">
        <Link href="/" className="text-xl font-extrabold tracking-tight">{brand}</Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((l) => <Link key={l.href} href={l.href} className="hover:text-accent">{l.label}</Link>)}
        </nav>
        <Link href="/order" className="rounded-full bg-ink px-g3 py-2 text-sm font-semibold text-cream hover:bg-accent">
          Order sekarang
        </Link>
      </div>
      <nav className="flex gap-5 overflow-x-auto px-g3 pb-2 text-sm font-medium md:hidden">
        {links.map((l) => <Link key={l.href} href={l.href} className="whitespace-nowrap">{l.label}</Link>)}
      </nav>
    </header>
  );
}
