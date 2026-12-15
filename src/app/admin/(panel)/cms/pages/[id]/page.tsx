import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, Field, PageHeader, SubmitButton, inputCls } from "@/components/admin/ui";
import { deletePage, savePage } from "../../actions";

export default async function EditPage({ params }: PageProps<"/admin/cms/pages/[id]">) {
  const { id } = await params;
  let page = { id: "", slug: "", title: "", meta_description: "", body: "", published: true };
  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("pages").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    page = data;
  }
  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader title={page.id ? "Edit halaman" : "Halaman baru"} />
      <Card>
        <form action={savePage} className="space-y-4">
          <input type="hidden" name="id" value={page.id} />
          <Field label="Judul (H1)"><input name="title" required defaultValue={page.title} className={inputCls} /></Field>
          <Field label="Alamat halaman (slug)" hint="Huruf kecil dan tanda hubung, mis. kaos-polos-bekasi"><input name="slug" required defaultValue={page.slug} className={inputCls} /></Field>
          <Field label="Deskripsi untuk Google" hint="120–160 karakter"><textarea name="meta_description" rows={2} defaultValue={page.meta_description ?? ""} className={inputCls} /></Field>
          <Field label="Isi halaman" hint="Baris diawali ## menjadi subjudul. Pisahkan paragraf dengan baris kosong."><textarea name="body" rows={16} defaultValue={page.body} className={inputCls + " font-mono"} /></Field>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={page.published} /> Tayangkan</label>
          <SubmitButton />
        </form>
      </Card>
      {page.id && (
        <form action={deletePage}><input type="hidden" name="id" value={page.id} />
          <button className="text-sm text-red-600 underline">Hapus halaman ini</button></form>
      )}
    </div>
  );
}
