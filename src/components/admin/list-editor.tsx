"use client";

import { useState } from "react";
import { inputCls } from "./ui";

type Row = Record<string, string>;

// Editor daftar sederhana (mis. FAQ, langkah order, keunggulan) yang disimpan sebagai JSON
export function ListEditor({ name, fields, initial }: {
  name: string; fields: { key: string; label: string; textarea?: boolean }[]; initial: Row[];
}) {
  const [rows, setRows] = useState<Row[]>(initial);
  const update = (i: number, k: string, v: string) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      {rows.map((r, i) => (
        <div key={i} className="grid gap-2 rounded-lg border bg-neutral-50 p-3 md:grid-cols-[1fr_2fr_auto]">
          {fields.map((f) => f.textarea ? (
            <textarea key={f.key} aria-label={f.label} placeholder={f.label} value={r[f.key] ?? ""} rows={2}
              onChange={(e) => update(i, f.key, e.target.value)} className={inputCls + " mt-0"} />
          ) : (
            <input key={f.key} aria-label={f.label} placeholder={f.label} value={r[f.key] ?? ""}
              onChange={(e) => update(i, f.key, e.target.value)} className={inputCls + " mt-0"} />
          ))}
          <button type="button" onClick={() => setRows(rows.filter((_, j) => j !== i))} className="text-sm text-red-600">Hapus</button>
        </div>
      ))}
      <button type="button" onClick={() => setRows([...rows, {}])} className="text-sm font-medium underline">+ Tambah baris</button>
    </div>
  );
}
