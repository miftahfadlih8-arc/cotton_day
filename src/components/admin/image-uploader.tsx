"use client";

import { useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

// Upload foto ke Supabase Storage (bucket "media"), nilai disimpan sebagai daftar URL di input tersembunyi
export function ImageUploader({ name, initial = [], multiple = true, folder }: {
  name: string; initial?: string[]; multiple?: boolean; folder: string;
}) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    const supabase = createClient();
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      if (file.size > 5 * 1024 * 1024) { setError(`${file.name} lebih dari 5 MB`); continue; }
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const path = `${folder}/${crypto.randomUUID()}.${ext}`;
      const { error: err } = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
      if (err) { setError(err.message); continue; }
      uploaded.push(supabase.storage.from("media").getPublicUrl(path).data.publicUrl);
    }
    setUrls((prev) => (multiple ? [...prev, ...uploaded] : uploaded.slice(0, 1)));
    setBusy(false);
  }

  const move = (i: number, d: number) => setUrls((u) => {
    const n = [...u]; const j = i + d;
    if (j < 0 || j >= n.length) return n;
    [n[i], n[j]] = [n[j], n[i]]; return n;
  });

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />
      <div className="flex flex-wrap gap-3">
        {urls.map((u, i) => (
          <div key={u} className="relative h-24 w-24 overflow-hidden rounded-lg border bg-neutral-100">
            <Image src={u} alt="" fill sizes="96px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/60 text-xs text-white">
              {multiple && <button type="button" onClick={() => move(i, -1)} className="px-1">◀</button>}
              <button type="button" onClick={() => setUrls(urls.filter((x) => x !== u))} className="px-1">Hapus</button>
              {multiple && <button type="button" onClick={() => move(i, 1)} className="px-1">▶</button>}
            </div>
          </div>
        ))}
        <label className="flex h-24 w-24 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed text-center text-xs text-neutral-500 hover:bg-neutral-50">
          {busy ? "Mengupload..." : "+ Tambah foto"}
          <input type="file" accept="image/*" multiple={multiple} className="hidden" onChange={(e) => onFiles(e.target.files)} />
        </label>
      </div>
      {multiple && urls.length > 1 && <p className="mt-1 text-xs text-neutral-500">Foto pertama jadi foto utama.</p>}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
