# Yayasan Cana Pena — Website

Website statis untuk memperkenalkan Yayasan Cana Pena dan program donasinya.
Ditayangkan melalui GitHub Pages di **https://canapena.lokal.or.id/**.

## Struktur

- `index.html` — konten halaman (hero, tentang, program, donasi, kontak).
- `assets/style.css` — seluruh gaya tampilan.
- `assets/script.js` — daftar campaign, menu mobile, animasi, dan tahun footer.
- `CNAME` — domain kustom untuk GitHub Pages.
- `.nojekyll` — memastikan semua aset disajikan apa adanya.

## Memperbarui campaign

Edit array `campaigns` di bagian atas `assets/script.js`. Contoh satu item:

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

Setelah mengisi campaign asli, hapus atau ubah `sample: false` agar label **Contoh**
tidak muncul. Perbarui juga kalimat catatan di `index.html` bagian `#program`.

## Memperbarui rekening / QRIS / kontak

Bagian `#donasi` dan `#kontak` di `index.html` masih berisi penanda `TODO`.
Isi dengan nomor rekening, QRIS, e-wallet, email, WhatsApp, dan alamat resmi
sebelum mengumumkan alamat donasi kepada publik.

## Deploy

Setiap push ke branch `main` otomatis diterbitkan oleh GitHub Pages.
Tidak ada proses build yang diperlukan.

## Catatan keamanan

Token GitHub dan Cloudflare yang pernah dibagikan di chat harus dicabut/rotate
setelah proses pembuatan repository dan DNS selesai.
