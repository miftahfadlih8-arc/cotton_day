import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, Field, PageHeader, SubmitButton, inputCls } from "@/components/admin/ui";
import { ImageUploader } from "@/components/admin/image-uploader";
import { deletePortfolio, savePortfolio } from "../../actions";

export default async function PortfolioForm({ params }: PageProps<"/admin/catalog/portfolio/[id]">) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select("id, name").order("sort_order");
  let p = { id: "", title: "", client_name: "", description: "", product_id: "", technique: "", quantity: null as number | null, produced_at: "", images: [] as string[], published: true };
  if (id !== "new") {
    const { data } = await supabase.from("portfolio_items").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    p = data;
  }
  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader title={p.id ? `Edit: ${p.title}` : "Portofolio baru"} />
      <Card>
        <form action={savePortfolio} className="grid gap-4 md:grid-cols-2">
          <input type="hidden" name="id" value={p.id} />
          <div className="md:col-span-2"><Field label="Judul"><input name="title" required defaultValue={p.title} placeholder="Kaos komunitas lari Bekasi" className={inputCls} /></Field></div>
          <Field label="Nama klien" hint="Kosongkan jika klien tidak mau disebut"><input name="client_name" defaultValue={p.client_name ?? ""} className={inputCls} /></Field>
          <Field label="Produk / bahan">
            <select name="product_id" defaultValue={p.product_id ?? ""} className={inputCls}>
              <option value="">-</option>{(products ?? []).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
            </select>
          </Field>
          <Field label="Teknik"><input name="technique" defaultValue={p.technique ?? ""} placeholder="Sablon plastisol 2 warna" className={inputCls} /></Field>
          <Field label="Jumlah (pcs)"><input name="quantity" type="number" defaultValue={p.quantity ?? ""} className={inputCls} /></Field>
          <Field label="Tanggal produksi"><input name="produced_at" type="date" defaultValue={p.produced_at ?? ""} className={inputCls} /></Field>
          <label className="flex items-center gap-2 self-end text-sm"><input type="checkbox" name="published" defaultChecked={p.published} /> Tayang</label>
          <div className="md:col-span-2"><Field label="Cerita singkat"><textarea name="description" rows={3} defaultValue={p.description} className={inputCls} /></Field></div>
          <div className="md:col-span-2"><p className="mb-1 text-sm font-medium">Foto</p><ImageUploader name="images" folder="portfolio" initial={p.images} /></div>
          <div><SubmitButton /></div>
        </form>
      </Card>
      {p.id && <form action={deletePortfolio}><input type="hidden" name="id" value={p.id} /><button className="text-sm text-red-600 underline">Hapus</button></form>}
    </div>
  );
}
