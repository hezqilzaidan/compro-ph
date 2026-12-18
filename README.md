# Website Profil Resmi — TKIT Permata Hati (SPS Permata Hati)

Website profil institusi resmi **TKIT Permata Hati** (Taman Kanak-Kanak Islam Terpadu / SPS Permata Hati) dalam **Bahasa Indonesia**. Dibangun dengan Next.js App Router, React 19, TypeScript, dan Tailwind CSS v4 dengan sistem warna yang diturunkan langsung dari logo sekolah.

## Teknologi yang Digunakan

- **Next.js 16.5.3** (App Router, Turbopack, Cache Components)
- **React 19.3.1** & **TypeScript 5**
- **Tailwind CSS v4.3.3** (token desain di blok `@theme` pada `src/app/globals.css`)
- **Lucide React** (`lucide-react`) + ikon media sosial SVG kustom (`src/components/site/SocialIcons.tsx`)

---

## Cara Menjalankan Proyek

Pastikan **Node.js 20+** dan **npm** sudah terpasang.

```powershell
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan (http://localhost:3000)
npm run dev

# 3. Pemeriksaan kualitas kode (ESLint)
npm run lint

# 4. Build produksi & jalankan server produksi
npm run build
npm run start
```

---

## Edit Info Sekolah di Sini

Semua konten yang dapat diubah oleh pengelola sekolah dipusatkan di **dua file** di folder `src/data/` — tidak perlu mengubah komponen UI saat memperbarui informasi.

### 1. Konten, Kontak & Copywriting → `src/data/schoolData.ts`

Buka [`src/data/schoolData.ts`](src/data/schoolData.ts) untuk mengubah:

| Bagian di `schoolData.ts` | Apa yang bisa diubah |
| --- | --- |
| `schoolInfo` | Nama sekolah, nomor WhatsApp (`whatsapp` & `whatsappDisplay`), email, alamat, tautan Google Maps, jam operasional, dan tautan Instagram/YouTube/Facebook |
| `heroSlides` | 4 slide utama beranda (foto, judul, subjudul, warna blok trapesium, dan tombol CTA) |
| `programs` | 4 jenjang/program belajar (Playgroup, TK A, TK B, Ekstrakurikuler) |
| `factCards` | 8 kartu fakta & keunggulan sekolah (rasio guru, tahfidz, sentra, dll.) |
| `curriculumIntro` & `partnerLogos` | Narasi kurikulum dan daftar logo mitra pada pita marquee (`public/images/partners/`) |
| `lifePillars` | 3 pilar kehidupan sekolah |
| `newsItems` | Berita & kegiatan terbaru (klik kartu akan membuka modal artikel lengkap) |
| `socialPosts` | Postingan carousel aktivitas pada panel kanan bagian berita |
| `drawerMenus`, `quicklinks`, `footerLinks`, `trustEmblems` | Menu navigasi, quicklinks, tautan footer, dan emblem kepercayaan |

> **Format Nomor WhatsApp:** Isi `schoolInfo.whatsapp` hanya dengan angka format internasional tanpa `+` atau spasi (contoh: `62818774777`). Tautan tombol WhatsApp, header, dan formulir PPDB otomatis menggunakan nomor tersebut.

### 2. Foto & Aset Media → `src/data/mediaAssets.ts` & `public/images/`

Buka [`src/data/mediaAssets.ts`](src/data/mediaAssets.ts) untuk melihat seluruh aset foto asli sekolah yang aktif dipakai:

- **Identitas & Kegiatan Utama (`public/images/`)**: `logo.jpg`, `hero.jpg`, `mengaji.jpg`, `pembelajaran.jpg`, `pembelajaran2.jpg`, `ruangan kelas.jpg`, `upacaraa.jpg`.
- **Ekstrakurikuler (`public/images/eskul/`)**: `eskul-berkuda.jpg`, `eskul-camping.jpg`, `eskul-panahan.jpg`.
- **Logo Mitra (`public/images/partners/`)**: `kemendikdasmen.png`, `himpaudi.png`, `ucare-indonesia.png`, `qudwah-indonesia.png`, `baznas.png`.
- Komponen `SafeImage` (`src/components/site/SafeImage.tsx`) otomatis menampilkan placeholder berlogo sekolah apabila suatu file gambar belum ditemukan.

---

## Checklist Placeholder (`// TODO`) Sebelum Go-Live

Cari komentar `// TODO` di [`src/data/schoolData.ts`](src/data/schoolData.ts) dan ganti dengan data resmi sekolah sebelum publikasi:

- [ ] **Nomor WhatsApp resmi** (`schoolInfo.whatsapp` & `schoolInfo.whatsappDisplay`)
- [ ] **Alamat email resmi** (`schoolInfo.email`)
- [ ] **Alamat lengkap & tautan Google Maps** (`schoolInfo.address` & `schoolInfo.addressLink`)
- [ ] **Tautan media sosial resmi** (`schoolInfo.instagram`, `instagramHandle`, `youtube`, `facebook`)
- [ ] **Tanggal & isi berita/postingan kegiatan** (`newsItems` dan `socialPosts`)

---

## Struktur Ringkas Folder

```text
public/images/           # Foto sekolah & logo resmi
src/
├── app/
│   ├── globals.css      # Token warna (@theme), animasi marquee & reduced-motion
│   ├── layout.tsx       # Font Figtree, metadata Bahasa Indonesia, viewport themeColor
│   ├── page.tsx         # Halaman utama (Server Component)
│   ├── icon.svg         # Favicon SVG emblem permata sekolah
│   ├── favicon.ico      # Favicon ICO emblem sekolah
│   └── apple-icon.png   # Ikon layar utama iOS/Apple
├── components/
│   ├── home/            # Seksi beranda: Hero, Programs, Facts, Curriculum, Pillars, News, Footer
│   └── site/            # Header, NavDrawer, PPDBModal, ArticleModal, Logo, AngledButton, dll.
├── data/
│   ├── schoolData.ts    # Sumber data utama sekolah (EDIT DI SINI)
│   └── mediaAssets.ts   # Manifest aset gambar & fallback SVG
└── lib/
    └── actions.ts       # Router aksi navigasi, modal PPDB & WhatsApp
```
