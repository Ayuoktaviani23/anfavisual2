# ANFA Visual — Website

Website satu halaman bergaya retro. Murni statis (HTML, CSS, JS): **tanpa database, tanpa build, tanpa server**. Semua order masuk lewat WhatsApp.

## Isi folder

```
anfa-visual/
├── index.html        halaman utama
├── css/style.css     tampilan
├── css/intro.css     animasi kucing pembuka, galeri, FAQ
├── js/config.js      <-- SATU-SATUNYA file yang perlu kamu edit
├── js/main.js        logika (jam, pilih layanan, pesan WA, galeri Drive)
├── assets/           logo.png, favicon.svg
├── vercel.json       pengaturan Vercel (opsional)
└── README.md
```

## Deploy ke Vercel

1. Buat repo GitHub, lalu upload semua isi folder ini (file `index.html` harus ada di **root** repo).
2. Buka vercel.com, **Add New > Project**, pilih repo tadi.
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan. Klik **Deploy**.
4. Setiap kali kamu edit `js/config.js` lalu push ke GitHub, Vercel otomatis memperbarui website.

Alternatif tanpa GitHub: install Vercel CLI, jalankan `vercel` di dalam folder ini.

## Yang perlu kamu isi di `js/config.js`

| Bagian | Isi |
|---|---|
| `sosmed.instagram` / `sosmed.tiktok` | Link profil lengkap. Kosong = tombol disembunyikan (cocok untuk yang menyusul). |
| `layanan` | Nama, deskripsi, harga "mulai dari", satuan (/slide, /video, dst). Harga `0` = "dibahas di WA". |
| `pembukaan` | Label dan catatan Harga Pembukaan. `aktif: false` untuk mematikannya. |
| `revisi` | Teks jumlah revisi. |
| `drive` | Folder Drive portofolio dan testimoni (sudah terisi). |
| `promo` | Banner promo opsional (kolom kode promo selalu ada). |
| `faq` | Tanya jawab. |
| `intro` | `false` untuk mematikan animasi pembuka. |
| `statistik.pesananSelesai` | Isi hanya kalau angkanya benar-benar ada. |

## Mengubah website setelah di-upload

Bisa kapan saja. Edit `js/config.js` (harga, link, FAQ), commit dan push ke GitHub, lalu Vercel otomatis deploy ulang dalam sekitar satu menit. Foto baru di folder Drive tampil sendiri tanpa deploy.

## Struk pesanan WhatsApp

Pelanggan memilih layanan dan jumlah, mengisi nama, kebutuhan, tenggat, dan kode promo (diketik manual, tidak dicek otomatis). Tombol WhatsApp membuka chat dengan struk seperti ini (nomor ref dibuat acak per kunjungan):

```
🧾 *STRUK PESANAN*
✨ *ANFA VISUAL* ✨

==============================
         ANFA VISUAL
    Design + Edit + Create
==============================
No  : AV-0612-YAM8
Tgl : 06 Des 2026, 23:35 WIB
------------------------------
10x Pembuatan PPT     Rp40.000
1x Layanan Lainnya     dibahas
   Sampul buku catatan
------------------------------
ESTIMASI              Rp40.000
+ layanan lain (dibahas)
* Harga Pembukaan
==============================

👤 *Nama:* Rina
📅 *Dibutuhkan:* 20 Des 2026
🎟️ *Kode promo:* MAHASISWA10
📝 *Kebutuhan:*
Tema biru retro, 10 slide
```

Judul, slogan, dan kalimat penutup bisa diganti di `struk` pada `config.js`.

## Cara pakai Google Drive

1. Taruh screenshot testimoni / hasil karya di folder Drive.
2. Klik kanan folder/file > **Bagikan** > Akses umum: **Siapa saja yang memiliki link**, peran **Pelihat**. Tanpa ini, gambar tidak akan muncul di website.
3. Salin ID dari link:
   - File: `drive.google.com/file/d/`**`ID_FILE`**`/view`
   - Folder: `drive.google.com/drive/folders/`**`ID_FOLDER`**
4. Pilih salah satu cara:
   - **Default (sudah aktif):** isi `folderId` saja. Isi folder tampil lewat tampilan bawaan Drive, file baru muncul sendiri.
   - **Galeri kartu otomatis (lebih cantik):** isi juga `drive.apiKey`. Buat di console.cloud.google.com: buat project, aktifkan **Google Drive API**, lalu **Credentials > Create API key**. Batasi key itu ke domain Vercel-mu (HTTP referrers) dan ke Drive API saja. Key ini memang terlihat di browser, jadi pembatasan itu wajib.
   - **Manual:** isi daftar `item` dengan `{ id: "...", judul: "..." }`.

Minta izin pelanggan sebelum menampilkan chat atau nama mereka. Samarkan nomor HP di screenshot.

## Yang sengaja tidak ada (dan alasannya)

- **Validasi kode promo otomatis.** Di website statis, daftar kode bisa dilihat siapa saja lewat DevTools, jadi bukan pengaman sungguhan. Versi realistisnya: promo ditampilkan terbuka, pelanggan menyebut kode di chat, kamu yang konfirmasi.
- **Panel admin dengan password di JavaScript.** Password itu ikut terunduh ke browser pengunjung. Jadi tidak aman, dan tidak dipasang.
- **Form pesanan, lacak pesanan, dashboard admin.** Semuanya butuh database dan login. Diganti pesan WhatsApp yang terisi otomatis. Status pesanan diurus lewat chat.
- **Angka karangan dan testimoni palsu.** Bagian ini tampil hanya kalau datanya kamu isi.

## Catatan teknis

- Font (Pixelify Sans, DM Sans) dimuat dari Google Fonts. Kalau gagal dimuat, website memakai font cadangan sistem.
- Gambar Drive dipanggil lewat `drive.google.com/thumbnail`. Kalau file belum dibagikan publik atau Google sedang membatasi, kartu berganti menjadi tombol "Buka file di Google Drive".
- Pakai domain sendiri: Vercel > Project > Settings > Domains.

## Tambahan baru

- Katalog: edit `katalog` di `js/config.js`.
- Instagram dan TikTok: isi `sosmed` di `js/config.js`.
- Tampilan, kucing, kupu-kupu: `css/tema.css` dan `js/extra.js`.
