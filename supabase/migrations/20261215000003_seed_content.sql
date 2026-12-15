-- Konten awal COTTONDAY (semua bisa diubah dari Admin > Konten Website / Katalog)

insert into public.site_settings (key, value) values
('brand', '{"name":"COTTONDAY","tagline":"Kaos polos & kaos custom Bekasi, langsung dari produksi"}'),
('contact', '{"whatsapp":"6281200000000","email":"halo@cottonday.id","address":"Bekasi, Jawa Barat","city":"Bekasi","region":"Jawa Barat","maps_url":"","hours":"Senin–Sabtu, 08.00–17.00 WIB"}'),
('social', '{"instagram":"","tiktok":""}'),
('seo', '{"title":"COTTONDAY | Kaos Polos & Order Kaos Custom Bekasi","description":"Produksi kaos polos dan kaos custom sablon/DTF/bordir di Bekasi. Cotton combed 20s, 24s, 30s. Minimal order rendah, harga pabrik, kirim ke seluruh Indonesia.","keywords":["kaos polos bekasi","order kaos bekasi","konveksi kaos bekasi","sablon kaos bekasi","kaos custom bekasi","kaos polos cotton combed"]}'),
('tax', '{"ppn_enabled":false,"ppn_rate":11,"note":"Tarif efektif PPN. Ubah sesuai ketentuan pajak yang berlaku dan status PKP usaha."}')
on conflict (key) do nothing;

insert into public.cms_sections (key, title, subtitle, body, data, sort_order) values
('hero', 'Kaos polos & custom, langsung dari konveksi di Bekasi',
 'Pilih bahan, pilih warna, kirim desain. Kami produksi rapi dan tepat waktu.',
 null, '{"cta_primary":"Order sekarang","cta_secondary":"Lihat katalog","badges":["Minimal order 12 pcs","Cotton combed premium","Kirim seluruh Indonesia"]}', 10),
('usp', 'Kenapa COTTONDAY', null, null,
 '{"items":[{"title":"Harga pabrik","text":"Produksi sendiri di Bekasi, tanpa perantara."},{"title":"Bahan jelas","text":"Cotton combed 20s, 24s, 30s dengan banyak pilihan warna."},{"title":"Sablon & bordir","text":"Plastisol, DTF, rubber, dan bordir komputer."},{"title":"Tepat waktu","text":"Jadwal produksi jelas, progres bisa dipantau."}]}', 20),
('how_to_order', 'Cara order', 'Empat langkah, tanpa ribet', null,
 '{"steps":[{"title":"Pilih bahan & warna","text":"Lihat katalog atau tanya rekomendasi kami."},{"title":"Kirim desain & jumlah","text":"Isi form order atau chat WhatsApp."},{"title":"Terima penawaran","text":"Kami kirim quotation resmi, bayar DP untuk mulai."},{"title":"Produksi & kirim","text":"Kaos diproduksi, dicek kualitasnya, lalu dikirim."}]}', 30),
('faq', 'Pertanyaan yang sering ditanya', null, null,
 '{"items":[{"q":"Berapa minimal order?","a":"Kaos polos bisa mulai 1 lusin (12 pcs). Kaos sablon mulai 24 pcs per desain."},{"q":"Berapa lama produksinya?","a":"Umumnya 7–14 hari kerja setelah desain dan DP disetujui, tergantung jumlah dan teknik."},{"q":"Bisa kirim ke luar Bekasi?","a":"Bisa, kami kirim ke seluruh Indonesia lewat ekspedisi pilihan Anda."},{"q":"Apakah ada faktur pajak?","a":"Kami menyediakan quotation dan invoice resmi. Hubungi kami untuk kebutuhan faktur pajak."}]}', 40),
('cta', 'Siap bikin kaos?', 'Konsultasi gratis, kami bantu pilih bahan dan teknik sablon yang pas.', null, '{}', 50)
on conflict (key) do nothing;

insert into public.product_categories (name, slug, sort_order) values
('Kaos Polos', 'kaos-polos', 10),
('Kaos Custom', 'kaos-custom', 20),
('Polo & Lainnya', 'polo-lainnya', 30)
on conflict (slug) do nothing;

insert into public.products (category_id, name, slug, description, material, gsm, colors, base_price, min_order, sort_order)
select c.id, p.name, p.slug, p.description, p.material, p.gsm, p.colors, p.base_price, p.min_order, p.sort_order
from (values
 ('kaos-polos','Kaos Polos Cotton Combed 30s','kaos-polos-combed-30s','Bahan tipis, adem, dan lembut. Favorit untuk kaos harian dan merchandise.','Cotton Combed 30s',150,array['Putih','Hitam','Navy','Abu Misty','Maroon','Hijau Botol','Kuning Mustard','Cream'],0,12,10),
 ('kaos-polos','Kaos Polos Cotton Combed 24s','kaos-polos-combed-24s','Sedikit lebih tebal dari 30s, jatuh lebih bagus. Cocok untuk kaos komunitas dan brand.','Cotton Combed 24s',170,array['Putih','Hitam','Navy','Abu Tua','Maroon','Sage','Cream'],0,12,20),
 ('kaos-polos','Kaos Polos Cotton Combed 20s','kaos-polos-combed-20s','Tebal dan kokoh, cocok untuk kaos oversize dan streetwear.','Cotton Combed 20s',200,array['Putih','Hitam','Abu Tua','Cream','Coklat Mocca'],0,12,30),
 ('kaos-custom','Kaos Custom Sablon','kaos-custom-sablon','Kaos dengan sablon plastisol, rubber, atau DTF sesuai desain Anda.','Cotton Combed 24s/30s',null,array['Semua warna katalog'],0,24,40),
 ('polo-lainnya','Kaos Polo Lacoste CVC','kaos-polo-lacoste-cvc','Polo berkerah untuk seragam kantor, event, dan komunitas. Bisa bordir logo.','Lacoste CVC',null,array['Putih','Hitam','Navy','Merah','Biru Benhur'],0,24,50)
) as p(cat, name, slug, description, material, gsm, colors, base_price, min_order, sort_order)
join public.product_categories c on c.slug = p.cat
on conflict (slug) do nothing;

insert into public.pages (slug, title, meta_description, body, published) values
('kaos-polos-bekasi', 'Kaos Polos Bekasi: Cotton Combed 20s, 24s, 30s',
 'Cari kaos polos di Bekasi? COTTONDAY produksi kaos polos cotton combed 20s, 24s, 30s, banyak warna, harga grosir, minimal 1 lusin.',
 E'COTTONDAY adalah produsen kaos polos di Bekasi. Kami membuat kaos polos cotton combed 20s, 24s, dan 30s dalam banyak pilihan warna, dengan jahitan rapi dan ukuran S sampai XXL.\n\n## Pilihan bahan kaos polos\n\nCotton combed 30s terasa tipis dan adem untuk dipakai sehari-hari. Cotton combed 24s sedikit lebih tebal dan jatuhnya lebih bagus. Cotton combed 20s paling tebal, cocok untuk model oversize.\n\n## Beli kaos polos grosir di Bekasi\n\nKaos polos bisa dipesan mulai 1 lusin. Semakin banyak jumlahnya, semakin murah harga per potong. Anda bisa ambil langsung di Bekasi atau kami kirim ke seluruh Indonesia.\n\n## Cara pesan\n\nIsi form order di halaman utama atau chat WhatsApp kami. Sebutkan bahan, warna, ukuran, dan jumlah, lalu kami kirimkan penawaran resmi.', true),
('konveksi-kaos-bekasi', 'Konveksi Kaos Bekasi untuk Brand, Komunitas, dan Perusahaan',
 'Konveksi kaos di Bekasi untuk kaos brand, seragam kantor, event, dan komunitas. Sablon plastisol, DTF, bordir. Konsultasi gratis.',
 E'COTTONDAY adalah konveksi kaos di Bekasi yang mengerjakan pesanan brand clothing, seragam perusahaan, kaos event, dan kaos komunitas.\n\n## Layanan konveksi kami\n\nKami mengerjakan potong, jahit, sablon, bordir, sampai packing. Anda cukup kirim desain dan jumlah, kami urus sisanya.\n\n## Kenapa memilih konveksi di Bekasi\n\nLokasi kami dekat dengan Jakarta, Cikarang, dan Bekasi kota, jadi pengiriman cepat dan Anda bisa datang langsung melihat sampel bahan.\n\n## Minta penawaran\n\nKirim detail pesanan lewat form order. Kami balas dengan quotation resmi berisi harga, jadwal produksi, dan syarat pembayaran.', true),
('sablon-kaos-bekasi', 'Sablon Kaos Bekasi: Plastisol, DTF, Rubber, Bordir',
 'Jasa sablon kaos di Bekasi: plastisol, DTF, rubber, dan bordir komputer. Hasil awet, warna tajam, bisa satuan sampai ribuan pcs.',
 E'Butuh sablon kaos di Bekasi? COTTONDAY menyediakan sablon plastisol, rubber, DTF, dan bordir komputer untuk kaos, polo, dan jaket.\n\n## Teknik sablon yang tersedia\n\nPlastisol cocok untuk jumlah besar dengan warna solid. DTF cocok untuk desain penuh warna dan jumlah kecil. Bordir memberi kesan rapi dan premium untuk seragam.\n\n## Berapa minimal order sablon?\n\nSablon plastisol mulai 24 pcs per desain. Untuk DTF bisa lebih sedikit. Tanyakan ke kami untuk rekomendasi teknik paling hemat.\n\n## Konsultasi gratis\n\nKirim desain Anda, kami bantu pilih teknik dan bahan yang paling pas dengan budget.', true)
on conflict (slug) do nothing;
