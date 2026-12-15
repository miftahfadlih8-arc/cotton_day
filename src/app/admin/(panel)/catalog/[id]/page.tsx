import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, Field, PageHeader, SubmitButton, inputCls } from "@/components/admin/ui";
import { ImageUploader } from "@/components/admin/image-uploader";
import type { Product } from "@/lib/types";
import { deleteProduct, saveProduct } from "../actions";

const empty: Product = {
  id: "", category_id: null, name: "", slug: "", description: "", material: "", gsm: null, colors: [],
  sizes: ["S", "M", "L", "XL", "XXL"], base_price: 0, min_order: 12, images: [], published: true, sort_order: 0,
};

export default async function ProductForm({ params }: PageProps<"/admin/catalog/[id]">) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: categories } = await supabase.from("product_categories").select("id, name").order("sort_order");
  let p = empty;
  if (id !== "new") {
    const { data } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    p = data;
  }
  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader title={p.id ? `Edit: ${p.name}` : "Produk baru"} />
      <Card>
        <form action={saveProduct} className="grid gap-4 md:grid-cols-2">
          <input type="hidden" name="id" value={p.id} />
          <div className="md:col-span-2"><Field label="Nama produk"><input name="name" required defaultValue={p.name} className={inputCls} /></Field></div>
          <Field label="Kategori">
            <select name="category_id" defaultValue={p.category_id ?? ""} className={inputCls}>
              <option value="">-</option>
              {(categories ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Slug (alamat)" hint="Kosongkan untuk dibuat otomatis"><input name="slug" defaultValue={p.slug} className={inputCls} /></Field>
          <div className="md:col-span-2"><Field label="Deskripsi"><textarea name="description" rows={3} defaultValue={p.description} className={inputCls} /></Field></div>
          <Field label="Bahan"><input name="material" defaultValue={p.material ?? ""} placeholder="Cotton Combed 30s" className={inputCls} /></Field>
          <Field label="Gramasi (gsm)"><input name="gsm" type="number" defaultValue={p.gsm ?? ""} className={inputCls} /></Field>
          <Field label="Warna" hint="Pisahkan dengan koma"><input name="colors" defaultValue={p.colors.join(", ")} className={inputCls} /></Field>
          <Field label="Ukuran" hint="Pisahkan dengan koma"><input name="sizes" defaultValue={p.sizes.join(", ")} className={inputCls} /></Field>
          <Field label="Harga mulai (Rp/pcs)" hint="Isi 0 untuk tampil 'Tanya harga'"><input name="base_price" type="number" min={0} defaultValue={p.base_price} className={inputCls} /></Field>
          <Field label="Minimal order (pcs)"><input name="min_order" type="number" min={1} defaultValue={p.min_order} className={inputCls} /></Field>
          <Field label="Urutan tampil"><input name="sort_order" type="number" defaultValue={p.sort_order} className={inputCls} /></Field>
          <label className="flex items-center gap-2 self-end text-sm"><input type="checkbox" name="published" defaultChecked={p.published} /> Tayang di website</label>
          <div className="md:col-span-2"><p className="mb-1 text-sm font-medium">Foto</p><ImageUploader name="images" folder="products" initial={p.images} /></div>
          <div><SubmitButton /></div>
        </form>
      </Card>
      {p.id && <form action={deleteProduct}><input type="hidden" name="id" value={p.id} /><button className="text-sm text-red-600 underline">Hapus produk</button></form>}
    </div>
  );
}
