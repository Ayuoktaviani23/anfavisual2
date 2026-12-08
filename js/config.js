/* ============================================================
   ANFA VISUAL — SEMUA YANG PERLU KAMU EDIT ADA DI FILE INI
   Edit di sini, push ke GitHub, Vercel otomatis memperbarui web.
   Tidak perlu menyentuh index.html / main.js.
   ============================================================ */
window.ANFA = {
  /* ---------- WhatsApp (format internasional, tanpa + dan tanpa 0 di depan) ---------- */
  wa: {
    nomor: "6287884676661",          // 0878-8467-6661
    tampil: "0878-8467-6661",
    pesanUmum: "Halo ANFA Visual, saya mau tanya soal jasa desain/editing."
  },

  /* ---------- Sosmed (menyusul) ----------
     Isi link profil lengkap, mis. "https://instagram.com/riwashxanfa".
     Kosong ("") = tombol otomatis disembunyikan. */
  sosmed: {
    instagram: "https://www.instagram.com/riwashxanfa?avpt=MXM1bTEwa2V4b3h1MQ==",
    tiktok: "https://www.tiktok.com/@riwash.1?_r=1&_t=ZS-9C2pniwgpRk"
  },

  /* ---------- Harga Pembukaan ----------
     Label + catatan yang tampil di hero, daftar layanan, dan struk WA.
     Ganti label kalau mau: "Harga Perkenalan", "Harga Grand Opening", dst.
     aktif: false = disembunyikan (misal setelah masa pembukaan selesai). */
  pembukaan: {
    aktif: true,
    label: "Harga Pembukaan",
    catatan: "Harga perkenalan selama masa pembukaan. Bisa berubah sewaktu-waktu."
  },

  /* ---------- Layanan & harga ----------
     harga  = harga "mulai dari" per satuan (angka saja, tanpa titik).
              harga 0 = "Dibahas di WA".
     satuan = tampil setelah harga, mis. "/slide".
     icon   = video, poster, ppt, foto, logo, undangan, lainnya
     custom = true -> pelanggan mengetik sendiri layanan yang diinginkan. */
  layanan: [
    { id: "video",    file: "Video",    nama: "Edit Video",       desc: "Reels, TikTok, YouTube",   harga: 10000, satuan: "video",    icon: "video" },
    { id: "poster",   file: "Desain",   nama: "Poster & Feed",    desc: "Desain media sosial",      harga: 5000,  satuan: "desain",   icon: "poster" },
    { id: "ppt",      file: "Presentasi",   nama: "Pembuatan PPT",    desc: "Bisnis dan akademis",      harga: 4000,  satuan: "slide",    icon: "ppt" },
    { id: "foto",     file: "Foto",     nama: "Edit Foto",        desc: "Foto produk dan pribadi",  harga: 5000,  satuan: "foto",     icon: "foto" },
    { id: "logo",     file: "Logo",     nama: "Desain Logo",      desc: "Identitas visual brand",   harga: 15000, satuan: "logo",     icon: "logo" },
    { id: "undangan", file: "Undangan", nama: "Undangan Digital", desc: "Acara versi digital",      harga: 12000, satuan: "undangan", icon: "undangan" },
    { id: "lainnya",  file: "Lainnya",  nama: "Layanan Lainnya",  desc: "Kebutuhan lain? Ceritakan saja, harganya kita bahas di WhatsApp.", harga: 0, satuan: "", icon: "lainnya", custom: true }
  ],

  /* ---------- Katalog: [kategori, ikon, nama, penjelasan, harga, satuan]. Harga 0 = "Tanya harga" ---------- */
  katalog: [
    ["Video","video","Video Reels / TikTok","Potong, teks, musik",10000,"video"],
    ["Video","video","Video Ucapan","Ulang tahun, wisuda",0,""],
    ["Desain","poster","Poster / Flyer","Acara dan promo",5000,"desain"],
    ["Desain","poster","Feed Instagram","Tampilan akun rapi",5000,"desain"],
    ["Desain","logo","Logo","Untuk usaha atau tim",15000,"logo"],
    ["Desain","poster","Banner / Spanduk","Siap cetak",0,""],
    ["Desain","poster","Daftar Menu","Kafe dan warung",0,""],
    ["Desain","logo","Label Kemasan","Stiker produk",0,""],
    ["Foto","foto","Edit Foto","Lebih terang dan bersih",5000,"foto"],
    ["Foto","foto","Ganti Latar Foto","Pas foto, foto produk",0,""],
    ["Tugas & Kerja","ppt","Slide PPT","Presentasi menarik",4000,"slide"],
    ["Tugas & Kerja","ppt","CV Kreatif","Untuk lamar kerja",0,""],
    ["Undangan","undangan","Undangan Digital","Nikah, ultah, acara",12000,"undangan"]
  ],

  /* ---------- Revisi ---------- */
  revisi: "3x revisi ringan",

  /* ---------- Struk pesanan (teks yang terkirim ke WhatsApp) ---------- */
  struk: {
    judul: "🧾 STRUK PESANAN 🧾",
    slogan: "✨ Design · Edit · Create ✨",
    penutup: "🙏 Harga akhir kita bahas di chat ya. Terima kasih sudah pesan di ANFA Visual! 💙"
  },

  /* ---------- Google Drive ----------
     Folder harus dibagikan: "Siapa saja yang memiliki link" -> Pelihat.

     Mode 1 (default, tanpa setup): isi folder tampil lewat tampilan bawaan Drive.
     Mode 2 (lebih cantik, otomatis): isi "apiKey" dengan API key Google Drive
       (cara buat ada di README.md). Foto di folder otomatis jadi galeri kartu.
     Mode 3 (manual): isi daftar "item" dengan ID file, mis.
       { id: "ID_FILE_DRIVE", judul: "Poster Kafe Senja" } */
  drive: {
    apiKey: "",
    tampilkanNamaFile: false,
    portofolio: {
      folderId: "1oEyCfJddtGeFmi87-Kz8hzOzBCbTtDRS",
      item: []
    },
    testimoni: {
      folderId: "1re3vUAP71DL5YUEnyHBGbwD0NV_lVpdQ",
      item: []
    }
  },

  /* ---------- Promo (opsional) ----------
     Kode promo TIDAK divalidasi otomatis (website statis).
     Pelanggan mengetik kode sendiri di kolom "Kode promo", kodenya ikut
     tercetak di struk WhatsApp, lalu kamu yang konfirmasi.
     Banner promo di bawah hanya pengumuman; aktif: true untuk menampilkannya. */
  promo: {
    aktif: false,
    judul: "Promo pelajar dan mahasiswa",
    keterangan: "Ketik kode di kolom Kode promo saat memesan.",
    kode: "ISI-KODE-DI-SINI"
  },

  /* ---------- Angka bukti (opsional, isi hanya kalau datanya nyata) ---------- */
  statistik: {
    pesananSelesai: ""               // contoh: "50+"
  },

  /* ---------- Animasi pembuka singkat (sekali per kunjungan, bisa dilewati) ---------- */
  intro: true,

  /* ---------- Kata yang berganti di judul: "Butuh ___ kece?" ---------- */
  kataKunci: ["desain", "edit video", "poster", "PPT", "logo", "undangan"],

  /* ---------- Tanya jawab (isi sesuai kebijakanmu) ---------- */
  faq: [
    { t: "Boleh revisi berapa kali?", j: "Ada 3x revisi ringan, misalnya ganti teks, warna, atau posisi elemen." },
    { t: "Kenapa disebut Harga Pembukaan?", j: "Itu harga perkenalan selama masa pembukaan ANFA Visual. Harganya bisa berubah sewaktu-waktu, jadi pesan lebih awal lebih hemat." },
    { t: "Layanan yang aku mau tidak ada di daftar?", j: "Pilih Layanan Lainnya, tulis kebutuhanmu, dan harganya kita bahas di WhatsApp." },
    { t: "Bagaimana cara pakai kode promo?", j: "Ketik kodenya di kolom Kode promo. Kode ikut tercetak di struk, lalu kami konfirmasi di chat." }
  ]
};