# Yayasan Canapena — Website

Website statis Yayasan Sosial Caruban Nagari Pawenang Asih (YASCANAPENA) Kota Cirebon.
Ditayangkan di **https://canapena.lokal.or.id/** melalui GitHub Pages.

## Sumber data

Seluruh profil, pengurus, rekening, dan kontak diambil dari dokumen profil resmi yang diberikan:

- Nama resmi: Yayasan Canapena (YASCANAPENA)
- Nomor pengesahan: AHU-0008920.AH.01.04.TAHUN 2025
- Rekening resmi: Bank BJB 0151809294100 (a.n. yascanapena)
- Program utama: Gerakan Maghrib Mengaji
- Email: canapena47@gmail.com
- WhatsApp: 08773110897 / 087886377779
- Alamat: Jalan Ahmad Yani Kp. Pegambiran RT 04 RW 10, Kelurahan Pegambiran, Lemahwungkuk, Kota Cirebon

Gaya visual dan tema "Dahsyatnya Sedekah Subuh" terinspirasi dari campaign Dana Mustadhafin.
**Rekening, kode unik, dan nomor WhatsApp Dana Mustadhafin tidak digunakan** — site ini hanya memakai data resmi Canapena.

## Struktur file

- `index.html` — seluruh konten halaman.
- `assets/style.css` — gaya tampilan hijau-emas.
- `assets/script.js` — campaign, menu mobile, tombol salin, animasi.
- `assets/favicon.svg` — ikon situs.
- `CNAME` — domain kustom GitHub Pages.
- `.nojekyll` — memastikan aset disajikan apa adanya.

## Memperbarui campaign

Edit array `campaigns` di bagian atas `assets/script.js`:

```js
{
  category: "Pendidikan",
  title: "Nama campaign",
  summary: "Ringkasan singkat campaign.",
  target: "Target: Rp 10.000.000",
  status: "Berjalan",
  sample: false
}
```

Ubah `sample: false` agar label **Contoh** hilang, lalu perbarui kalimat catatan di bagian `#program` pada `index.html`.

## Menambahkan foto pengurus

Saat ini pengurus ditampilkan dengan inisial. Jika foto resmi tersedia, simpan di `assets/` lalu ganti elemen `<span class="avatar">` pada kartu pengurus dengan tag `<img>`.

## Deploy

Push ke branch `main` otomatis menerbitkan ke GitHub Pages. Tidak ada proses build.

## Keamanan

Token GitHub dan Cloudflare yang pernah dibagikan di chat sebaiknya dicabut/dirotate setelah pekerjaan selesai.
