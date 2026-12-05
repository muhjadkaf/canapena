# Yayasan Canapena — Website bergaya aplikasi

Website statis Yayasan Sosial Caruban Nagari Pawenang Asih (YASCANAPENA) Kota Cirebon.
Tampilan dirancang menyerupai aplikasi SATUWAKAF: lebar 480px, font Exo, tema hijau-teal + emas, kartu program, banner, dan navigasi bawah.

Live: **https://canapena.lokal.or.id/** (GitHub Pages: `https://muhjadkaf.github.io/canapena/`)

## Sumber data

- Nama resmi: Yayasan Canapena (YASCANAPENA)
- Nomor pengesahan: AHU-0008920.AH.01.04.TAHUN 2025
- Rekening resmi: Bank BJB 0151.8092.94100 (a.n. YASCANAPENA)
- Program utama: Gerakan Maghrib Mengaji
- Program: Jumat Berkah — “Hadirkan Senyum, Tumbuhkan Harapan”
- Campaign: Santunan Untuk Mereka — “Amanahmu Sudah Sampai Ke Tangan Yang Tepat.”
- Email: canapena47@gmail.com
- WhatsApp: Dewi 087886377779 · Putra 08977777881 · alternatif 08773110897
- Alamat: Jalan Ahmad Yani Kp. Pegambiran RT 04 RW 10, Kelurahan Pegambiran, Lemahwungkuk, Kota Cirebon

Materi dari Dana Mustadhafin hanya dipakai sebagai inspirasi gaya. Link donasi, rekening BCA/Mandiri, kode unik, dan kontak Dana Mustadhafin **tidak digunakan**.

## Struktur file

- `index.html` — empat layar (Beranda, Program, Sedekah, Profil) + layar detail program.
- `assets/style.css` — gaya mobile-app, kartu, banner, navigasi bawah.
- `assets/script.js` — data campaign, filter, pencarian, carousel, detail, tombol salin.
- `assets/favicon.svg` — ikon situs.
- `CNAME` — domain kustom GitHub Pages.
- `.nojekyll` — memastikan aset disajikan apa adanya.

## Fitur

- Navigasi bawah untuk berpindah layar tanpa reload.
- Banner otomatis dengan tiga program unggulan.
- Filter kategori dan pencarian campaign.
- Detail program dengan tombol “Baca Selengkapnya”, tombol bagikan, dan CTA sedekah.
- Tombol salin nomor rekening BJB.

## Menambahkan foto

Foto dari chat belum tersedia sebagai file, jadi kartu dan galeri memakai placeholder bermotif.
Simpan file berikut di folder `assets/` lalu push ke `main` agar foto tampil otomatis:

| File | Digunakan di |
| --- | --- |
| `assets/santunan-mereka.jpg` | Foto utama campaign Santunan Untuk Mereka |
| `assets/santunan-1.jpg` | Galeri / foto campaign Sedekah Subuh |
| `assets/santunan-2.jpg` | Galeri / foto Jumat Berkah |
| `assets/santunan-3.jpg` | Galeri / foto Gerakan Maghrib Mengaji |
| `assets/qris.jpg` | Kartu QRIS di layar Sedekah (NMID ID1026497570667) |

## Deploy

Push ke branch `main` otomatis menerbitkan ke GitHub Pages. Tidak ada proses build.

## Keamanan

Token GitHub dan Cloudflare yang pernah dibagikan di chat sebaiknya dicabut/dirotase setelah pekerjaan selesai.
