"use client";

import { useActionState } from "react";
import type { Product } from "@/lib/types";
import { waLink } from "@/lib/format";
import { submitOrder, type OrderState } from "./actions";

const input = "mt-1 w-full rounded-xl border border-ink/15 bg-white px-3 py-2.5 focus:border-accent focus:outline-none";

export function OrderForm({ products, whatsapp, defaultProduct }: { products: Product[]; whatsapp: string; defaultProduct?: string }) {
  const [state, action, pending] = useActionState<OrderState, FormData>(submitOrder, {});

  if (state.ok) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <p className="text-2xl font-bold">Terima kasih, order Anda sudah masuk!</p>
        {state.orderNo && state.orderNo !== "-" && <p className="mt-2">Nomor order: <b>{state.orderNo}</b></p>}
        <p className="mt-2 text-ink/70">Tim kami akan menghubungi Anda lewat WhatsApp untuk penawaran harga.</p>
        {whatsapp && (
          <a href={waLink(whatsapp, `Halo COTTONDAY, saya baru kirim order ${state.orderNo ?? ""}.`)}
            className="mt-6 inline-block rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white">Konfirmasi via WhatsApp</a>
        )}
      </div>
    );
  }

  const err = (k: string) => state.fieldErrors?.[k] && <span className="text-sm text-red-600">{state.fieldErrors[k]}</span>;

  return (
    <form action={action} className="grid gap-4 rounded-2xl bg-white p-6 md:grid-cols-2 md:p-8">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block">Nama *<input name="name" required className={input} />{err("name")}</label>
      <label className="block">No. WhatsApp *<input name="phone" required inputMode="tel" placeholder="08xx" className={input} />{err("phone")}</label>
      <label className="block">Email<input name="email" type="email" className={input} />{err("email")}</label>
      <label className="block">Instansi / brand<input name="company" className={input} /></label>
      <label className="block">Produk
        <select name="product_id" defaultValue={defaultProduct ?? ""} className={input}>
          <option value="">Belum tahu, minta rekomendasi</option>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      <label className="block">Warna<input name="color" placeholder="mis. Hitam" className={input} /></label>
      <label className="block">Total jumlah (pcs) *<input name="quantity" type="number" min={1} required defaultValue={24} className={input} />{err("quantity")}</label>
      <label className="block">Butuh selesai tanggal<input name="deadline" type="date" className={input} /></label>
      <fieldset className="md:col-span-2">
        <legend>Rincian ukuran (opsional)</legend>
        <div className="mt-1 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {["S", "M", "L", "XL", "XXL", "3XL"].map((s) => (
            <label key={s} className="text-sm">{s}<input name={`size_${s}`} type="number" min={0} className={input} /></label>
          ))}
        </div>
      </fieldset>
      <label className="block md:col-span-2">Detail desain / sablon
        <textarea name="notes" rows={4} placeholder="Posisi sablon, jumlah warna, link desain (Google Drive), dll." className={input} />
      </label>
      {state.error && <p className="text-red-600 md:col-span-2">{state.error}</p>}
      <button disabled={pending}
        className="rounded-full bg-accent px-6 py-3 font-semibold text-white hover:brightness-95 disabled:opacity-60 md:col-span-2">
        {pending ? "Mengirim..." : "Kirim order"}
      </button>
    </form>
  );
}
