import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "COTTONDAY | Kaos Polos & Order Kaos Custom Bekasi",
    template: "%s | COTTONDAY",
  },
  description:
    "COTTONDAY: produksi kaos polos dan kaos custom sablon di Bekasi. Bahan cotton combed, minimal order rendah, harga grosir, siap kirim se-Indonesia.",
  keywords: ["kaos polos bekasi", "order kaos bekasi", "konveksi kaos bekasi", "sablon kaos bekasi", "kaos custom bekasi"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "id_ID", siteName: "COTTONDAY" },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
