import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, Field, Help, PageHeader, SubmitButton, inputCls } from "@/components/admin/ui";
import { ImageUploader } from "@/components/admin/image-uploader";
import { ListEditor } from "@/components/admin/list-editor";
import type { Section, Settings } from "@/lib/types";
import { saveSection, saveSettings } from "./actions";

const sectionLabels: Record<string, string> = {
  hero: "Banner utama (hero)", usp: "Keunggulan", how_to_order: "Cara order", faq: "FAQ", cta: "Ajakan di bawah halaman",
};

export default async function CmsPage() {
  const supabase = await createClient();
  const [{ data: settingRows }, { data: sections }] = await Promise.all([
    supabase.from("site_settings").select("key, value"),
    supabase.from("cms_sections").select("*").order("sort_order"),
  ]);
  const s = Object.fromEntries((settingRows ?? []).map((r) => [r.key, r.value])) as Partial<Settings>;

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader title="Konten Website" description="Ubah teks, foto, kontak, dan SEO landing page. Perubahan langsung tampil di website setelah disimpan."
        actions={<Link href="/admin/cms/pages" className="rounded-lg border px-3 py-2 text-sm">Halaman SEO →</Link>} />

      <Help title="Tips SEO supaya mudah ditemukan di Google">
        <p>Tulis judul dan deskripsi memakai kata yang dicari orang, misalnya &quot;kaos polos Bekasi&quot; atau &quot;order kaos Bekasi&quot;.</p>
        <p>Deskripsi SEO idealnya 120–160 karakter. Isi alamat dan WhatsApp dengan benar karena dipakai Google untuk pencarian lokal.</p>
        <p>Tambahkan foto produk asli dan portofolio secara rutin. Konten baru membantu peringkat naik.</p>
      </Help>

      <Card title="Identitas, kontak & SEO">
        <form action={saveSettings} className="grid gap-4 md:grid-cols-2">
          <Field label="Nama brand"><input name="brand_name" defaultValue={s.brand?.name} className={inputCls} /></Field>
          <Field label="Tagline"><input name="brand_tagline" defaultValue={s.brand?.tagline} className={inputCls} /></Field>
          <Field label="No. WhatsApp" hint="Format 08xx atau 628xx"><input name="whatsapp" defaultValue={s.contact?.whatsapp} className={inputCls} /></Field>
          <Field label="Email"><input name="email" type="email" defaultValue={s.contact?.email} className={inputCls} /></Field>
          <Field label="Alamat lengkap"><input name="address" defaultValue={s.contact?.address} className={inputCls} /></Field>
          <Field label="Jam operasional"><input name="hours" defaultValue={s.contact?.hours} className={inputCls} /></Field>
          <Field label="Kota"><input name="city" defaultValue={s.contact?.city} className={inputCls} /></Field>
          <Field label="Provinsi"><input name="region" defaultValue={s.contact?.region} className={inputCls} /></Field>
          <Field label="Link Google Maps"><input name="maps_url" defaultValue={s.contact?.maps_url} className={inputCls} /></Field>
          <Field label="Instagram (URL)"><input name="instagram" defaultValue={s.social?.instagram} className={inputCls} /></Field>
          <Field label="TikTok (URL)"><input name="tiktok" defaultValue={s.social?.tiktok} className={inputCls} /></Field>
          <div />
          <Field label="Judul SEO"><input name="seo_title" defaultValue={s.seo?.title} className={inputCls} /></Field>
          <Field label="Kata kunci" hint="Pisahkan dengan koma"><input name="seo_keywords" defaultValue={s.seo?.keywords?.join(", ")} className={inputCls} /></Field>
          <div className="md:col-span-2">
            <Field label="Deskripsi SEO" hint="120–160 karakter"><textarea name="seo_description" rows={2} defaultValue={s.seo?.description} className={inputCls} /></Field>
          </div>
          <div><SubmitButton /></div>
        </form>
      </Card>

      {(sections as Section[] | null)?.map((sec) => {
        const data = sec.data as Record<string, unknown>;
        return (
          <Card key={sec.id} title={sectionLabels[sec.key] ?? sec.key}>
            <form action={saveSection} className="space-y-4">
              <input type="hidden" name="key" value={sec.key} />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Judul"><input name="title" defaultValue={sec.title ?? ""} className={inputCls} /></Field>
                <Field label="Subjudul"><input name="subtitle" defaultValue={sec.subtitle ?? ""} className={inputCls} /></Field>
              </div>
              {sec.key === "hero" && (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Teks tombol utama"><input name="cta_primary" defaultValue={String(data.cta_primary ?? "")} className={inputCls} /></Field>
                    <Field label="Teks tombol kedua"><input name="cta_secondary" defaultValue={String(data.cta_secondary ?? "")} className={inputCls} /></Field>
                  </div>
                  <div><p className="mb-1 text-sm font-medium">Foto banner</p>
                    <ImageUploader name="image" folder="cms" multiple={false} initial={sec.image_url ? [sec.image_url] : []} /></div>
                  <div><p className="mb-1 text-sm font-medium">Label keunggulan singkat</p>
                    <ListEditor name="badges" fields={[{ key: "text", label: "Label" }]}
                      initial={((data.badges as string[]) ?? []).map((text) => ({ text }))} /></div>
                </>
              )}
              {sec.key === "usp" && <ListEditor name="items" fields={[{ key: "title", label: "Judul" }, { key: "text", label: "Penjelasan", textarea: true }]} initial={(data.items as Record<string, string>[]) ?? []} />}
              {sec.key === "how_to_order" && <ListEditor name="steps" fields={[{ key: "title", label: "Langkah" }, { key: "text", label: "Penjelasan", textarea: true }]} initial={(data.steps as Record<string, string>[]) ?? []} />}
              {sec.key === "faq" && <ListEditor name="items" fields={[{ key: "q", label: "Pertanyaan" }, { key: "a", label: "Jawaban", textarea: true }]} initial={(data.items as Record<string, string>[]) ?? []} />}
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={sec.published} /> Tampilkan</label>
                <SubmitButton />
              </div>
            </form>
          </Card>
        );
      })}
    </div>
  );
}
