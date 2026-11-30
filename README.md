# Yayasan Canapena — Website

Website statis Yayasan Sosial Caruban Nagari Pawenang Asih (YASCANAPENA) Kota Cirebon.
Ditayangkan di **https://canapena.lokal.or.id/** melalui GitHub Pages (alternatif: `https://muhjadkaf.github.io/canapena/`).

## Sumber data

Profil, pengurus, rekening, dan kontak diambil dari dokumen profil resmi dan materi campaign yang diberikan:

- Nama resmi: Yayasan Canapena (YASCANAPENA)
- Nomor pengesahan: AHU-0008920.AH.01.04.TAHUN 2025
- Rekening resmi: Bank BJB 0151.8092.94100 (a.n. YASCANAPENA)
- Program utama: Gerakan Maghrib Mengaji
- Program: Jumat Berkah — “Hadirkan Senyum, Tumbuhkan Harapan”
- Campaign: Santunan Untuk Mereka — “Amanahmu Sudah Sampai Ke Tangan Yang Tepat.”
- Email: canapena47@gmail.com
- WhatsApp: Dewi 087886377779 · Putra 08977777881 · alternatif 08773110897
- Alamat: Jalan Ahmad Yani Kp. Pegambiran RT 04 RW 10, Kelurahan Pegambiran, Lemahwungkuk, Kota Cirebon

Tema visual “Dahsyatnya Sedekah Subuh” terinspirasi dari campaign Dana Mustadhafin.
**Link donasi, rekening BCA/Mandiri, kode unik 023, dan kontak Dana Mustadhafin tidak dipakai** — program Jumat Berkah memakai rekening BJB dan WhatsApp resmi Canapena.

## Struktur file

- `index.html` — seluruh konten halaman, termasuk sorotan campaign dan galeri foto.
- `assets/style.css` — gaya hijau-emas, termasuk tampilan galeri.
- `assets/script.js` — daftar campaign, menu mobile, tombol salin, animasi.
- `assets/favicon.svg` — ikon situs.
- `CNAME` — domain kustom GitHub Pages.
- `.nojekyll` — memastikan aset disajikan apa adanya.

## Menambahkan foto campaign

Foto yang dikirim lewat chat tidak tersedia sebagai file lokal, jadi saat ini slot foto menampilkan placeholder bermotif.
Untuk menampilkan foto asli, simpan file dengan nama berikut di folder `assets/`, lalu push ke `main`:

| File | Digunakan di |
| --- | --- |
| `assets/santunan-mereka.jpg` | Foto utama campaign “Santunan Untuk Mereka” |
| `assets/santunan-1.jpg` | Galeri kegiatan #1 |
| `assets/santunan-2.jpg` | Galeri kegiatan #2 |
| `assets/santunan-3.jpg` | Galeri kegiatan #3 |

Jika ingin format lain (PNG/WebP), ubah ekstensi pada atribut `src` di `index.html`.
Halaman akan otomatis memakai foto begitu file tersedia; placeholder hanya muncul jika file belum ada.

## Memperbarui campaign

Edit array `campaigns` di bagian atas `assets/script.js`:

```js
{
  category: "Santunan Yatim",
  title: "Santunan Untuk Mereka",
  summary: "Ringkasan campaign.",
  target: "BJB 0151.8092.94100",
  status: "Berjalan",
  sample: false
}
```

## Deploy

Push ke branch `main` otomatis menerbitkan ke GitHub Pages. Tidak ada proses build.

## Keamanan

Token GitHub dan Cloudflare yang pernah dibagikan di chat sebaiknya dicabut/dirotate setelah pekerjaan selesai.
