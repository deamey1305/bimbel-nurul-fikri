# Bimbel Nurul Fikri · Konsep Web App

Mini project tes teknis **Frontend Magang** (PT Indonesia Juara Semesta, program MagangHub): rancangan mockup dan web app untuk **Bimbel Nurul Fikri (BKB NF)**.

> Ini proyek latihan seleksi, **bukan situs resmi** Nurul Fikri. Data program, jadwal, dan cabang adalah data contoh.

- **Demo (deploy):** https://bimbel-nurul-fikri.vercel.app
- **Mockup:** https://www.figma.com/design/tdANdOudBFBsPBLtdIXKVa/Mockup-Website-Bimbel-Nurul-Fikri---Nadhea-Ameylia?node-id=0-1&t=ySxTk8Bqd09OBrsZ-1
- **Catatan riset identitas visual:** [`docs/RISET-IDENTITAS-VISUAL.md`](docs/RISET-IDENTITAS-VISUAL.md)

## Deskripsi

Web app satu halaman-ganti-halaman (SPA) yang memperkenalkan layanan bimbel dan memudahkan calon siswa mendaftar. Tampilan mengikuti identitas visual situs resmi Bimbel Nurul Fikri (gradien biru, tombol biru langit, aksen mint dan peach, navbar pil putih).

### Halaman

| Rute           | Isi                                                                          |
| -------------- | ---------------------------------------------------------------------------- |
| `/`            | Beranda: hero, keunggulan, program unggulan, alur pendaftaran, ajakan daftar |
| `/program`     | Daftar program dengan filter jenjang (Semua, SD, SMP, SMA, Gap Year)         |
| `/program/:id` | Detail program, mata pelajaran, ringkasan, tombol daftar                     |
| `/daftar`      | Formulir pendaftaran dengan validasi dan halaman konfirmasi                  |
| `*`            | Halaman 404                                                                  |

### Fitur

- Navigasi antarhalaman dengan React Router; menu hamburger di mobile.
- Responsif (desktop, tablet, mobile) dengan CSS murni dan CSS variables.
- Filter program, pilihan program otomatis terisi dari tombol "Daftar" (`/daftar?program=ppls`).
- Validasi formulir inline (nama, email, nomor WhatsApp Indonesia, program, cabang, persetujuan) dengan pesan error yang dibacakan pembaca layar.
- Aksesibilitas dasar: tautan lewati-ke-konten, indikator fokus, label formulir, `aria-*`, dan dukungan `prefers-reduced-motion`.

## Framework dan teknologi

- **React 18** + **Vite 5**
- **React Router 6**
- CSS biasa (tanpa pustaka UI), font **Poppins** dan **Cinzel** lewat `@fontsource` (tanpa permintaan ke Google Fonts)
- Data statis di `src/data/programs.js` (tanpa backend)

## Cara menjalankan

Prasyarat: Node.js 18 atau lebih baru.

```bash
npm install
npm run dev        # server pengembangan, buka http://localhost:5173
npm run build      # build produksi ke folder dist/
npm run preview    # mencoba hasil build di http://localhost:4173
```

## Deploy

**Vercel (disarankan):** impor repositori GitHub di vercel.com, biarkan pengaturan bawaan (Framework: Vite). `vercel.json` sudah menangani rute SPA.

**Netlify:** build command `npm run build`, publish directory `dist`. Berkas `public/_redirects` sudah menangani rute SPA.

**GitHub Pages:** gunakan HashRouter dan base path repositori:

```bash
VITE_ROUTER=hash VITE_BASE=/NAMA-REPO/ npm run build
```

lalu publikasikan isi `dist/` (mis. dengan paket `gh-pages`).

## Struktur proyek

```
src/
  components/   Navbar, Footer, Logo, Icon, ProgramCard
  data/         programs.js (data contoh)
  pages/        Home, Programs, ProgramDetail, Register, NotFound
  styles.css    design tokens + gaya seluruh halaman
mockup/         papan mockup, panduan gaya, bingkai desktop dan mobile
docs/           catatan riset identitas visual + tangkapan layar referensi
```

## Asumsi dan keputusan

1. **Objek rancangan.** "Nurul Fikri" adalah merek dengan banyak unit. Saya memilih **Bimbel Nurul Fikri (BKB NF)** karena situsnya tersedia untuk diriset dan layanannya (program per jenjang plus pendaftaran) cocok dijadikan web app sederhana.
2. **Halaman.** Dari tiga halaman mockup (beranda, daftar program, pendaftaran) diimplementasikan semuanya, ditambah detail program dan 404.
3. **Data contoh.** Mata pelajaran, jadwal, cabang, dan deskripsi program dibuat sendiri karena situs resmi tidak menampilkan rinciannya. Nama jenjang, tahun berdiri 1985, dan nomor telepon mengikuti situs resmi.
4. **Formulir tidak mengirim data.** Tidak ada backend, jadi setelah validasi lulus, aplikasi menampilkan ringkasan beserta nomor referensi acak.
5. **Logo.** Logo pada aplikasi adalah wordmark buatan sendiri yang meniru karakter logo asli. Jika berkas resmi tersedia, ganti isi `src/components/Logo.jsx`.
6. **Warna dan font.** Warna diambil dengan sampling piksel dari tangkapan layar situs resmi; font diperkirakan. Detail di dokumen riset.
7. **Tanpa testimoni.** Agar tidak membuat ulasan palsu, bagian testimoni dari situs asli tidak ditiru.
8. **Kontras tombol.** Tombol biru langit memakai gradien sedikit lebih gelap di bagian bawah agar teks putih lebih terbaca, dengan tetap menjaga kesan warna merek.

## Lisensi dan catatan merek

Nama dan identitas Nurul Fikri adalah milik pemiliknya. Repositori ini hanya untuk tujuan seleksi dan pembelajaran.
