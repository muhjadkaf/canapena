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

## Foto program

Foto diambil dari arsip kegiatan yayasan pada branch `muhjadkaf-foto` (30 foto asli) dan disalin ke `assets/` agar tiap program punya gambar sendiri:

| File | Isi foto | Digunakan di |
| --- | --- | --- |
| `assets/santunan-mereka.jpg` | Kunjungan rumah: bingkisan merah diserahkan ke seorang ibu dan anaknya | Kartu & detail Santunan Untuk Mereka |
| `assets/santunan-1.jpg` | Anak-anak membaca buku di tikar pada kegiatan pagi | Kartu Sedekah Subuh & galeri |
| `assets/santunan-2.jpg` | Makan gratis Jumat Berkah di depan Rumah Makan Dewi Az Zahra | Kartu Jumat Berkah & galeri |
| `assets/santunan-3.jpg` | Anak-anak mengaji bersama di Sekretariat YASCANAPENA | Kartu Gerakan Maghrib Mengaji & galeri |
| `assets/kegiatan-hadrah.jpg` | Remaja yayasan berlatih hadrah dengan rebana di sekretariat, di bawah banner Gerakan Maghrib Mengaji | Galeri |
| `assets/kegiatan-bingkisan.jpg` | Anak-anak menerima bingkisan merah dan kuning di halaman rumah warga pada malam hari | Galeri |
| `assets/kegiatan-makan.jpg` | Anak-anak dan warga makan bersama di tikar depan Rumah Makan Dewi Az Zahra | Galeri |
| `assets/qris.jpg` | Kartu QRIS di layar Sedekah (NMID ID1026497570667) | Kartu QRIS |

Narasi tiap program hanya menyebut hal yang terlihat di foto atau yang memang tercatat di poster kegiatan (misalnya banner “Gerakan Maghrib Mengaji” dan “1 piring nasi = 1 senyum”). Nama penerima manfaat tidak dicantumkan.

## Deploy

Push ke branch `main` otomatis menerbitkan ke GitHub Pages. Tidak ada proses build.

## Keamanan

Token GitHub dan Cloudflare yang pernah dibagikan di chat sebaiknya dicabut/dirotase setelah pekerjaan selesai.
