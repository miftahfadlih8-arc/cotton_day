import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts, getSettings } from "@/lib/content";
import { OrderForm } from "./order-form";

export const metadata: Metadata = {
  title: "Order Kaos Online",
  description: "Form order kaos polos dan kaos custom COTTONDAY Bekasi. Isi detail pesanan, kami kirim penawaran resmi lewat WhatsApp.",
  alternates: { canonical: "/order" },
};

async function Form({ searchParams }: { searchParams: Promise<{ produk?: string }> }) {
  const [products, settings, { produk }] = await Promise.all([getProducts(), getSettings(), searchParams]);
  const defaultProduct = products.find((p) => p.slug === produk)?.id;
  return <OrderForm products={products} whatsapp={settings.contact.whatsapp} defaultProduct={defaultProduct} />;
}

export default function OrderPage({ searchParams }: PageProps<"/order">) {
  return (
    <section className="mx-auto max-w-3xl px-g3 py-g5">
      <h1 className="text-g2 font-extrabold tracking-tight">Order kaos</h1>
      <p className="mb-8 mt-2 text-ink/70">Isi form di bawah. Kami balas dengan penawaran harga dalam 1×24 jam kerja.</p>
      <Suspense fallback={<div className="h-96 rounded-2xl bg-white" />}>
        <Form searchParams={searchParams as Promise<{ produk?: string }>} />
      </Suspense>
    </section>
  );
}
