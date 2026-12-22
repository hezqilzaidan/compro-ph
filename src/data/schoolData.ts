/**
 * ============================================================
 *  SPS PERMATA HATI: CENTRALIZED SCHOOL DATA
 * ============================================================
 *  Single source of truth for all editable school copy.
 *  The school owner only needs to edit THIS file to update:
 *  contact info, address, hours, programs, statistics, news,
 *  social posts, menus, and trust emblems.
 *
 *  NOTE ON WHATSAPP: `whatsapp` must be digits only in
 *  international format (62...), e.g. 62818774777.
 * ============================================================
 */

import type { IconComponent } from "reicon-react";
import {
  BookBookmark,
  BookOpen,
  Category,
  HeartHand,
  Leaf,
  Pen,
  ShieldCheck,
  Users,
} from "reicon-react";

/* ------------------------------------------------------------
   IDENTITAS SEKOLAH  (EDIT DI SINI)
------------------------------------------------------------ */
export interface SchoolInfo {
  name: string;
  nameShort: string;
  tagline: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  addressLink: string;
  mapsEmbedUrl: string;
  hours: string;
  /** Isi dengan URL penuh (https://...) jika akun resmi sudah aktif, atau biarkan null agar tidak dirender */
  instagram: string | null;
  instagramHandle: string | null;
  youtube: string | null;
  facebook: string | null;
}

export const schoolInfo: SchoolInfo = {
  name: "SPS Permata Hati",
  nameShort: "PAUD Islam Terpadu",
  tagline: "PAUD Islam Terpadu",
  whatsapp: "62818774777",
  whatsappDisplay: "0818-77-4777",
  // TODO: ganti dengan alamat email resmi sekolah
  email: "info@spspermatahati.sch.id",
  address: "Jl. Setia I RT. 005 RW. 012, Kel. Jatiwaringin, Kec. Pondokgede, Kota Bekasi, Jawa Barat 17411",
  addressLink: "https://maps.app.goo.gl/RVSVRr9e7n1a93Rn9",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Jl.+Setia+I+RT+005+RW+012+Jatiwaringin+Pondokgede+Bekasi&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hours: "Senin - Jumat, 07.30 - 13.00 WIB",
  // TODO: Tempel URL resmi Instagram / Facebook / YouTube saat sudah siap (contoh: "https://instagram.com/spspermatahati").
  // Biarkan null agar tautan mati tidak muncul di halaman; tombol akan otomatis tampil begitu URL diisi.
  instagram: null,
  instagramHandle: null,
  youtube: null,
  facebook: null,
};

/** Build a ready-to-send WhatsApp chat link. */
export function waLink(message: string): string {
  return `https://wa.me/${schoolInfo.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waAskLink = waLink(
  `Halo Admin ${schoolInfo.name}, saya ingin bertanya tentang pendaftaran peserta didik baru.`
);

/* ------------------------------------------------------------
   HERO: 4 SLIDE CAROUSEL (Section 0)
------------------------------------------------------------ */
export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  /** Responsive object-position classes keeping children & teachers framed inside the 4:3 stage */
  imagePositionClass: string;
  /** Accent color associated with this slide */
  color: string;
  title: string;
  /** Single keyword on the final line of `title` underscored with a subtle gold crayon curve */
  highlightWord: string;
  subtitle: string;
  /** Single contextual info card anchored on the photo stage */
  cardBadge: string;
  cardText: string;
  cta: string;
  /** Where the CTA leads: section id or "ppdb" / "kunjungan" action */
  ctaAction: "tentang" | "program" | "berita" | "kunjungan";
}

export const heroSlides: HeroSlide[] = [
  {
    id: "slide-navy",
    image: "/images/hero.jpg",
    alt: "Siswa dan siswi SPS Permata Hati berseragam khas sekolah di ruang kelas",
    imagePositionClass: "object-top",
    color: "#0B2545",
    title: "Menumbuhkan Generasi Islami, Cerdas & Bahagia",
    highlightWord: "Bahagia",
    subtitle:
      "PAUD Islam Terpadu untuk usia 3-6 tahun (Playgroup, TK A & TK B) yang memadukan akhlakul karimah, tahfidz, dan eksplorasi sentra bermain.",
    cardBadge: "Promo Gelombang 1",
    cardText: "Potongan Rp 150.000 + Free SPP Juli 2027",
    cta: "Kenali Kami",
    ctaAction: "tentang",
  },
  {
    id: "slide-sky",
    image: "/images/pembelajaran2.jpg",
    alt: "Siswa SPS Permata Hati bermain balok kayu didampingi guru",
    imagePositionClass: "object-[center_62%]",
    color: "#0077B6",
    title: "Belajar Bermakna Melalui Bermain",
    highlightWord: "Bermain",
    subtitle:
      "Pendekatan sentra dan Montessori Islami untuk usia 3-6 tahun yang merangsang rasa ingin tahu, kemandirian, dan kerja sama.",
    cardBadge: "Sentra & Montessori Islami",
    cardText: "Senin - Jumat · 07.30 - 13.00 WIB",
    cta: "Program Belajar",
    ctaAction: "program",
  },
  {
    id: "slide-crimson",
    image: "/images/mengaji.jpg",
    alt: "Siswa SPS Permata Hati belajar mengaji Iqro dan mengenal huruf hijaiyah di kelas",
    imagePositionClass: "object-[center_35%]",
    color: "#D91E2A",
    title: "Mengasah Kreativitas & Motorik Sejak Dini",
    highlightWord: "Sejak Dini",
    subtitle:
      "Aktivitas mengaji Iqro', seni, sentra bermain, berkuda, panahan, dan camping yang membangun keberanian setiap anak.",
    cardBadge: "Tahfidz & Iqro' Harian",
    cardText: "Mengaji & Shalat Dhuha Setiap Pagi",
    cta: "Kegiatan Siswa",
    ctaAction: "berita",
  },
  {
    id: "slide-emerald",
    image: "/images/upacaraa.jpg",
    alt: "Upacara bendera siswa dan guru di halaman SPS Permata Hati",
    imagePositionClass: "object-[center_42%]",
    color: "#157A4B",
    title: "Lingkungan Sekolah Aman & Ramah Anak",
    highlightWord: "Ramah Anak",
    subtitle:
      "Suasana belajar hangat bersama pendidik berdedikasi yang mendampingi tumbuh kembang buah hati Anda secara penuh perhatian.",
    cardBadge: "Sekolah Ramah Anak",
    cardText: "Lingkungan Aman & Pendampingan 1:8",
    cta: "Jadwalkan Kunjungan",
    ctaAction: "kunjungan",
  },
];

/* ------------------------------------------------------------
   SECTION 1: PROGRAM & JENJANG PENDIDIKAN (Bento 2x2)
------------------------------------------------------------ */
export interface Program {
  id: string;
  title: string;
  badge: string;
  image: string;
  /** Optional object-position utility class for optimal framing/headroom */
  imagePositionClass?: string;
  description: string;
}

export const programs: Program[] = [
  {
    id: "playgroup",
    title: "Kelompok Bermain (Playgroup)",
    badge: "Usia 3 – 4 Tahun",
    image: "/images/pembelajaran.jpg",
    description:
      "Menumbuhkan rasa percaya diri dan keterampilan sosial melalui bermain bebas terarah, mengenal huruf, angka, serta pembiasaan doa harian sederhana.",
  },
  {
    id: "tk-a",
    title: "TK A: Fondasi Karakter",
    badge: "Usia 4 – 5 Tahun",
    image: "/images/hero.jpg",
    imagePositionClass: "object-[center_18%]",
    description:
      "Fondasi adab dan kemandirian diperkuat lewat sentra bermain, pengenalan hijaiyah dan Iqro, serta aktivitas motorik halus yang menyenangkan.",
  },
  {
    id: "tk-b",
    title: "TK B: Kesiapan SD & Tahfidz",
    badge: "Usia 5 – 6 Tahun",
    image: "/images/pembelajaran2.jpg",
    description:
      "Program kesiapan masuk SD: calistung yang menyenangkan, hafalan Juz 30, dan pembiasaan kepemimpinan agar anak percaya diri melangkah.",
  },
  {
    id: "ekskul",
    title: "Ekstrakurikuler & Bakat",
    badge: "Berkuda, Panahan & Camping",
    image: "/images/eskul/eskul-berkuda.jpg",
    imagePositionClass: "object-[center_22%]",
    description:
      "Wadah menyalurkan minat, keberanian, dan kemandirian anak: berkuda, latihan panahan, camping ceria, serta aktivitas seni dan motorik.",
  },
];

/* ------------------------------------------------------------
   SECTION 2: KEUNGGULAN & FAKTA (Staggered Mosaic 4x2)
------------------------------------------------------------ */
export interface FactCard {
  figure: string;
  label: string;
  copy: string;
  image: string;
  /** Optional object-position utility class for optimal framing/headroom */
  imagePositionClass?: string;
}

export const factCards: FactCard[] = [
  {
    figure: "1:8",
    label: "Rasio Guru & Siswa",
    copy: "Setiap pendidik mendampingi maksimal 8 anak agar perhatian dan kasih sayang tersalurkan penuh.",
    image: "/images/pembelajaran2.jpg",
    imagePositionClass: "object-[center_45%]",
  },
  {
    figure: "Tahfidz",
    label: "Juz 30 & Doa Harian",
    copy: "Pembiasaan hafalan surah pendek, Iqro, dan doa sehari-hari dengan metode murajaah yang menyenangkan.",
    image: "/images/news-Perwakilan%20Lomba%20Hafalan%20Al%20Quran%20Gebyar%20PAUD.jpg",
    imagePositionClass: "object-[center_18%]",
  },
  {
    figure: "Sentra",
    label: "Bermain & Alam",
    copy: "Kelas sentra, media Montessori Islami, dan praktik bercocok tanam yang merangsang eksplorasi aktif.",
    image: "/images/bercocoktanam.jpg",
    imagePositionClass: "object-[center_35%]",
  },
  {
    figure: "100%",
    label: "Berbasis Akhlak",
    copy: "Adab sebelum ilmu: setiap pagi diawali Morning Circle dan shalat Dhuha berjamaah bersama guru.",
    image: "/images/news-Morning%20Circle%20Dhuha%20time%20every%20day.jpg",
    imagePositionClass: "object-[center_45%]",
  },
  {
    figure: "5 Hari",
    label: "Belajar Menyenangkan",
    copy: "Rutinitas Senin–Jumat yang seimbang antara ibadah, sentra bermain, kreativitas, literasi, dan istirahat.",
    image: "/images/pembelajaran.jpg",
    imagePositionClass: "object-[center_42%]",
  },
  {
    figure: "Ramah Anak",
    label: "Lingkungan Aman",
    copy: "Area bermain dan kelas dirancang aman, bersih, dan menyenangkan sesuai standar sekolah ramah anak.",
    image: "/images/ruangan%20kelas.jpg",
    imagePositionClass: "object-[center_45%]",
  },
  {
    figure: "Camping",
    label: "Kemandirian & Alam",
    copy: "Kegiatan berkemah dan flying fox ceria melatih kerja sama, keberanian, serta kemandirian anak.",
    image: "/images/eskul/eskul-camping.jpg",
    imagePositionClass: "object-[center_35%]",
  },
  {
    figure: "Eskul",
    label: "Berkuda & Panahan",
    copy: "Ekstrakurikuler berkuda dan panahan melatih fokus, keseimbangan motorik, serta percaya diri.",
    image: "/images/eskul/eskul-panahan.jpg",
    imagePositionClass: "object-[center_30%]",
  },
];

/* ------------------------------------------------------------
   SECTION 3: KURIKULUM & MARQUEE PILLARS
------------------------------------------------------------ */
export interface Pillar {
  label: string;
  icon: IconComponent;
}

export const curriculumPillars: Pillar[] = [
  { label: "Kurikulum Merdeka PAUD", icon: BookOpen },
  { label: "Pembiasaan Akhlakul Karimah", icon: HeartHand },
  { label: "Tahfidz Juz 30 & Doa Harian", icon: BookBookmark },
  { label: "Sentra Bermain & Montessori", icon: Category },
  { label: "Sekolah Ramah Anak", icon: ShieldCheck },
  { label: "Kemitraan Parenting", icon: Users },
  { label: "Eksplorasi Sains & Alam", icon: Leaf },
  { label: "Kesiapan Calistung Menyenangkan", icon: Pen },
];

export interface PartnerLogo {
  id: string;
  name: string;
  logo: string;
  /** Tailwind height class tuned per logo aspect ratio for balanced optical scale */
  heightClass: string;
}

export const partnerLogos: PartnerLogo[] = [
  {
    id: "kemendikdasmen",
    name: "Kemendikdasmen",
    logo: "/images/partners/kemendikdasmen.png",
    heightClass: "h-10 md:h-12",
  },
  {
    id: "himpaudi",
    name: "HIMPAUDI",
    logo: "/images/partners/himpaudi.png",
    heightClass: "h-14 md:h-16",
  },
  {
    id: "laz-ucare-indonesia",
    name: "LAZ UCare Indonesia",
    logo: "/images/partners/ucare-indonesia.png",
    heightClass: "h-11 md:h-13",
  },
  {
    id: "qudwah-indonesia",
    name: "Qudwah Indonesia",
    logo: "/images/partners/qudwah-indonesia.png",
    heightClass: "h-12 md:h-14",
  },
  {
    id: "baznas",
    name: "BAZNAS",
    logo: "/images/partners/baznas.png",
    heightClass: "h-12 md:h-14",
  },
];

export const curriculumIntro = {
  heading: "Siap Melangkah ke Sekolah Dasar dengan Percaya Diri",
  paragraphs: [
    "Di SPS Permata Hati, persiapan masuk SD tidak hanya soal membaca dan berhitung. Kami menyeimbangkan pembentukan adab dan akhlak, kesiapan literasi-numerasi yang menyenangkan, serta kepercayaan diri sosial-emosional anak.",
    "Melalui pendekatan sentra dan pembiasaan harian, setiap anak tumbuh dengan kebiasaan ibadah yang tertanam, rasa ingin tahu yang terpelihara, dan keberanian untuk bertanya, mencoba, dan bekerja sama bersama teman.",
  ],
  linkLabel: "Jelajahi Kurikulum Kami",
};

/* ------------------------------------------------------------
   SECTION 4: TIGA PILAR KEHIDUPAN SEKOLAH
------------------------------------------------------------ */
export interface LifePillar {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const lifePillars: LifePillar[] = [
  {
    id: "ibadah",
    title: "Pembiasaan Ibadah & Mengaji",
    description:
      "Belajar Iqro dan hijaiyah, shalat dhuha berjamaah, adab harian, serta hafalan doa menjadi bagian tak terpisahkan dari keseharian.",
    image: "/images/mengaji.jpg",
  },
  {
    id: "kelas",
    title: "Ruang Kelas & Pojok Baca Nyaman",
    description:
      "Kelas terang dan lapang dengan pojok baca yang menumbuhkan cinta literasi sejak dini.",
    image: "/images/ruangan%20kelas.jpg",
  },
  {
    id: "pendampingan",
    title: "Pendampingan Hangat Guru & Orang Tua",
    description:
      "Guru sebagai fasilitator dan sahabat anak; orang tua dilibatkan lewat komunikasi rutin perkembangan.",
    image: "/images/pembelajaran2.jpg",
  },
];

/* ------------------------------------------------------------
   SECTION 5: BERITA, AGENDA & TERHUBUNG
------------------------------------------------------------ */
export type NewsCategory = "PPDB" | "Kegiatan" | "Kreativitas" | "Islami";

export interface NewsItem {
  id: string;
  category: NewsCategory;
  /** Color key for the angled category pill */
  categoryColor: "primary" | "sky" | "gold" | "emerald";
  date: string;
  title: string;
  excerpt: string;
  image: string;
  /** Use "contain" for infographic banners with edge-to-edge text; defaults to "cover". */
  imageFit?: "cover" | "contain";
  /** Optional alternate full-resolution asset shown inside ArticleModal (e.g. PPDB Flyer). */
  modalImage?: string;
  modalImageFit?: "cover" | "contain";
  /** Optional download CTA label shown when modalImage is provided. */
  downloadLabel?: string;
  paragraphs: string[];
}

// TODO: perbarui tanggal dan isi berita/kegiatan sesuai agenda sekolah terbaru
export const newsItems: NewsItem[] = [
  {
    id: "ppdb-dibuka",
    category: "PPDB",
    categoryColor: "primary",
    date: "02 Desember 2026",
    title: "Pendaftaran PPDB Tahun Ajaran Baru Resmi Dibuka",
    excerpt:
      "Kuota Playgroup, TK A, dan TK B terbatas setiap tahunnya. Segera amankan tempat untuk buah hati Anda di gelombang pertama.",
    image: "/images/ppdb.png",
    imageFit: "contain",
    modalImage: "/images/ppdb.png",
    modalImageFit: "contain",
    downloadLabel: "Simpan / Unduh Flyer",
    paragraphs: [
      "SPS Permata Hati resmi membuka pendaftaran peserta didik baru (PPDB) untuk tahun ajaran 2026/2027. Gelombang pertama berlangsung November – Desember 2026 dengan potongan Rp 150.000 serta Free SPP Juli 2027, dan gelombang kedua berlangsung Januari – Maret 2027 dengan potongan Rp 150.000.",
      "Orang tua dapat mendaftar langsung melalui tombol Daftar PPDB di website ini atau menghubungi nomor WhatsApp resmi sekolah (0818-77-4777). Tim kami akan membantu proses pendaftaran, jadwal observasi, hingga konfirmasi penerimaan.",
      "Kami menyarankan pendaftaran lebih awal karena kuota setiap rombongan belajar sengaja dijaga kecil agar setiap anak mendapat pendampingan maksimal dari guru.",
    ],
  },
  {
    id: "family-gathering",
    category: "Kegiatan",
    categoryColor: "sky",
    date: "29 November 2026",
    title: "Family Gathering SPS Permata Hati",
    excerpt:
      "Momen kebersamaan penuh kehangatan antara siswa, orang tua, dan guru SPS Permata Hati melalui pentas ceria serta wisata edukasi bersama.",
    image: "/images/news-Family%20Gathering%20SPS%20Permata%20Hati.jpg",
    paragraphs: [
      "Keluarga besar SPS Permata Hati menyelenggarakan kegiatan Family Gathering yang diikuti oleh seluruh siswa, orang tua, serta para guru dalam suasana akrab dan penuh keceriaan.",
      "Selain menjadi ajang silaturahmi untuk mempererat kemitraan sekolah dan keluarga, acara ini juga dimeriahkan oleh penampilan tarian tradisional anak-anak serta permainan interaktif yang menumbuhkan rasa percaya diri mereka.",
    ],
  },
  {
    id: "outing-pemadam",
    category: "Kegiatan",
    categoryColor: "sky",
    date: "24 November 2026",
    title: "Outing Edukasi ke Pemadam Kebakaran",
    excerpt:
      "Siswa belajar langsung mengenal profesi petugas pemadam kebakaran, armada mobil pemadam, serta edukasi keselamatan sejak usia dini.",
    image: "/images/news-pemadam.jpg",
    paragraphs: [
      "Dengan penuh antusias, siswa SPS Permata Hati mengikuti kegiatan outing edukasi ke markas Pemadam Kebakaran. Anak-anak diperkenalkan secara langsung pada tugas mulia petugas pemadam dan berbagai perlengkapan penyelamatan.",
      "Melalui kunjungan lapangan ini, siswa belajar tentang keselamatan diri, keberanian, serta cara bersikap tenang saat menghadapi keadaan darurat dengan cara yang menyenangkan dan ramah anak.",
    ],
  },
  {
    id: "lomba-hafalan-gebyar-paud",
    category: "Islami",
    categoryColor: "emerald",
    date: "20 November 2026",
    title: "Perwakilan Lomba Hafalan Al-Qur'an Gebyar PAUD",
    excerpt:
      "Siswa terbaik SPS Permata Hati tampil percaya diri mewakili sekolah dalam ajang Lomba Hafalan Al-Qur'an tingkat Gebyar PAUD.",
    image: "/images/news-Perwakilan%20Lomba%20Hafalan%20Al%20Quran%20Gebyar%20PAUD.jpg",
    paragraphs: [
      "Perwakilan siswa SPS Permata Hati turut berpartisipasi dalam ajang Lomba Hafalan Al-Qur'an pada kegiatan Gebyar PAUD dengan pendampingan penuh dari para guru dan orang tua.",
      "Keikutsertaan ini menjadi buah dari pembiasaan tahfidz Juz 30 di sekolah sekaligus melatih mental berani tampil, cinta Al-Qur'an, dan semangat berkompetisi secara sehat sejak dini.",
    ],
  },
  {
    id: "morning-circle-dhuha",
    category: "Islami",
    categoryColor: "emerald",
    date: "15 November 2026",
    title: "Morning Circle Dhuha Time Every Day",
    excerpt:
      "Pembiasaan rutin setiap pagi: Morning Circle penuh semangat dilanjutkan shalat Dhuha berjamaah untuk menanamkan adab dan ketenangan hati.",
    image: "/images/news-Morning%20Circle%20Dhuha%20time%20every%20day.jpg",
    paragraphs: [
      "Setiap hari sebelum memulai kegiatan sentra, siswa SPS Permata Hati mengawali pagi dengan Morning Circle dan pembiasaan shalat Dhuha berjamaah bersama para pendidik.",
      "Rutinitas harian ini membentuk kedisiplinan ibadah, kekhusyukan, dan adab islami secara alami sehingga anak tumbuh dengan hati yang tenang serta siap belajar dengan gembira.",
    ],
  },
  {
    id: "flying-fox",
    category: "Kegiatan",
    categoryColor: "sky",
    date: "12 November 2026",
    title: "Flying Fox Ceria: Melatih Keberanian & Motorik Anak",
    excerpt:
      "Siswa menjajal wahana flying fox di halaman sekolah dengan pengaman lengkap dan pendampingan instruktur untuk menumbuhkan rasa percaya diri.",
    image: "/images/eskul/eskul-flyingfox.jpg",
    paragraphs: [
      "Keceriaan dan tawa terdengar di halaman sekolah saat siswa SPS Permata Hati mengikuti kegiatan Flying Fox yang dirancang khusus ramah anak dengan peralatan pengaman berstandar dan pengawasan langsung instruktur.",
      "Melalui aktivitas luar ruang yang seru ini, anak-anak belajar menaklukkan rasa takut, mengasah keseimbangan serta koordinasi motorik kasar, dan tumbuh semakin percaya diri menghadapi tantangan baru.",
    ],
  },
  {
    id: "bercocok-tanam",
    category: "Kreativitas",
    categoryColor: "gold",
    date: "08 November 2026",
    title: "Kegiatan Bercocok Tanam: Belajar Mencintai Alam Sejak Dini",
    excerpt:
      "Bersama ibu guru di halaman sekolah, siswa menanam bibit sayuran di pot dan belajar merawat ciptaan Allah dengan penuh tanggung jawab.",
    image: "/images/bercocoktanam.jpg",
    paragraphs: [
      "Dengan sekop kecil dan penyiram tanaman, anak-anak SPS Permata Hati mempraktikkan langsung cara menanam bibit sayuran ke dalam pot bersama guru pendamping di halaman sekolah yang asri.",
      "Kegiatan bercocok tanam ini mengenalkan sains alam sederhana, melatih kesabaran dan motorik halus, sekaligus menumbuhkan rasa syukur serta kepedulian terhadap lingkungan sejak usia dini.",
    ],
  },
  {
    id: "outbound-ceria",
    category: "Kegiatan",
    categoryColor: "sky",
    date: "18 November 2026",
    title: "Camping Ceria: Melatih Keberanian & Kemandirian Siswa",
    excerpt:
      "Siswa mengikuti kegiatan camping di halaman sekolah: mendirikan tenda, bermain bersama, dan melatih kerja sama tim dengan penuh keceriaan.",
    image: "/images/eskul/eskul-camping.jpg",
    paragraphs: [
      "Halaman sekolah berubah menjadi bumi perkemahan mini yang penuh tawa. Anak-anak mengikuti rangkaian kegiatan camping ceria didampingi para pendidik dengan suasana aman dan menyenangkan.",
      "Kegiatan ini bertujuan melatih kemandirian, keberanian mencoba pengalaman baru, serta kerja sama tim. Guru mendampingi setiap sesi, memastikan seluruh anak berpartisipasi dengan antusias.",
    ],
  },
  {
    id: "panen-karya",
    category: "Kreativitas",
    categoryColor: "gold",
    date: "05 November 2026",
    title: "Ekstrakurikuler Berkuda & Panahan: Melatih Fokus Sejak Dini",
    excerpt:
      "Program ekstrakurikuler unggulan berkuda dan latihan panahan membantu mengasah motorik, keseimbangan, dan kepercayaan diri anak.",
    image: "/images/eskul/eskul-berkuda.jpg",
    paragraphs: [
      "SPS Permata Hati menghadirkan kegiatan ekstrakurikuler berkuda dan latihan panahan yang didampingi langsung oleh pelatih berpengalaman dan guru kelas.",
      "Melalui aktivitas fisik yang terarah dan ramah anak ini, siswa belajar menjaga keseimbangan, melatih konsentrasi membidik sasaran, serta menumbuhkan keberanian dan sportivitas sejak usia dini.",
    ],
  },
];

/* ---------- Info Gelombang PPDB & Rutinitas Harian (panel kanan Berita) ---------- */
export interface PpdbWave {
  name: string;
  period: string;
  benefit: string;
  bonus?: string;
}

export const ppdbWaves: PpdbWave[] = [
  {
    name: "Gelombang 1",
    period: "November – Desember 2026",
    benefit: "Potongan Rp 150.000",
    bonus: "Free SPP Juli 2027",
  },
  {
    name: "Gelombang 2",
    period: "Januari – Maret 2027",
    benefit: "Potongan Rp 150.000",
  },
];

export interface DailyScheduleItem {
  time: string;
  activity: string;
}

export const dailySchedule: DailyScheduleItem[] = [
  { time: "07.30", activity: "Penyambutan & Morning Circle" },
  { time: "08.00", activity: "Shalat Dhuha & Mengaji Iqro'" },
  { time: "09.00", activity: "Sentra Bermain & Calistung" },
  { time: "11.00", activity: "Ekstrakurikuler & Makan Sehat" },
  { time: "12.30", activity: "Doa Pulang & Penjemputan" },
];

/* ---------- Activity Post Carousel (panel kanan) ---------- */
export interface SocialPost {
  image: string;
  caption: string;
  date: string;
}

// TODO: perbarui tanggal, foto, dan caption postingan kegiatan sekolah terbaru
export const socialPosts: SocialPost[] = [
  {
    image: "/images/eskul/eskul-berkuda.jpg",
    caption: "Ekstrakurikuler berkuda di halaman sekolah: melatih keberanian dan keseimbangan sejak dini!",
    date: "10 Desember 2026",
  },
  {
    image: "/images/eskul/eskul-panahan.jpg",
    caption: "Latihan panahan bersama pelatih: belajar fokus, tenang, dan percaya diri membidik sasaran.",
    date: "04 Desember 2026",
  },
  {
    image: "/images/eskul/eskul-flyingfox.jpg",
    caption: "Serunya kegiatan flying fox ramah anak di halaman sekolah dengan pengaman lengkap!",
    date: "30 November 2026",
  },
  {
    image: "/images/eskul/eskul-camping.jpg",
    caption: "Camping ceria bersama guru dan teman-teman untuk menumbuhkan kemandirian dan kerja sama tim.",
    date: "26 November 2026",
  },
  {
    image: "/images/bercocoktanam.jpg",
    caption: "Bercocok tanam sayuran bersama ibu guru: belajar merawat alam dan bersyukur sejak dini.",
    date: "22 November 2026",
  },
  {
    image: "/images/news-Family%20Gathering%20SPS%20Permata%20Hati.jpg",
    caption: "Kebersamaan hangat keluarga besar SPS Permata Hati dalam acara Family Gathering.",
    date: "18 November 2026",
  },
  {
    image: "/images/news-pemadam.jpg",
    caption: "Outing edukasi ke Pemadam Kebakaran: mengenal profesi penyelamat dan keselamatan diri.",
    date: "14 November 2026",
  },
  {
    image: "/images/news-Perwakilan%20Lomba%20Hafalan%20Al%20Quran%20Gebyar%20PAUD.jpg",
    caption: "Perwakilan siswa SPS Permata Hati tampil percaya diri di Lomba Hafalan Al-Qur'an Gebyar PAUD.",
    date: "10 November 2026",
  },
  {
    image: "/images/news-Morning%20Circle%20Dhuha%20time%20every%20day.jpg",
    caption: "Morning Circle & pembiasaan shalat Dhuha berjamaah setiap pagi sebelum masuk sentra.",
    date: "06 November 2026",
  },
  {
    image: "/images/hero-photo%20bersama.jpg",
    caption: "Senyum penuh kasih sayang seluruh siswa dan pendidik SPS Permata Hati.",
    date: "01 November 2026",
  },
];

/* ------------------------------------------------------------
   KATA ORANG TUA: TESTIMONI WALI MURID (Section 5)
------------------------------------------------------------ */
export interface Testimonial {
  id: string;
  quote: string;
  parentName: string;
  role: string;
  initials: string;
  program: "Playgroup" | "TK A" | "TK B";
  programColor: NewsItem["categoryColor"];
}

// TODO: Ganti dengan kutipan asli wali murid SPS Permata Hati sebelum publish
export const testimonials: Testimonial[] = [
  {
    id: "testimoni-aisyah",
    quote:
      "Awalnya anak kami cukup pemalu saat masuk lingkungan baru, namun kesabaran dan sambutan hangat para guru membuat masa adaptasinya berjalan sangat lembut. Sekarang setiap pagi ia justru tidak sabar berangkat sekolah.",
    parentName: "Bunda Aisyah",
    role: "Wali Murid",
    initials: "BA",
    program: "TK B",
    programColor: "primary",
  },
  {
    id: "testimoni-rafa",
    quote:
      "Pembiasaan Shalat Dhuha, doa harian, dan mengaji Iqro' di sekolah terasa nyata dampaknya di rumah. Ananda kini terbiasa mengucap salam, berdoa sebelum makan, dan lebih tertib dalam aktivitas sehari-hari.",
    parentName: "Ayah Rafa",
    role: "Wali Murid",
    initials: "AR",
    program: "TK A",
    programColor: "sky",
  },
  {
    id: "testimoni-nadira",
    quote:
      "Metode belajarnya menyenangkan dan tidak menekan anak. Lewat sentra balok Montessori, outing edukasi, hingga berkuda dan panahan, anak kami tumbuh lebih berani, aktif, dan penuh rasa ingin tahu.",
    parentName: "Bunda Nadira",
    role: "Wali Murid",
    initials: "BN",
    program: "Playgroup",
    programColor: "emerald",
  },
];

/* ------------------------------------------------------------
   FAQ PPDB: 6 PERTANYAAN WAJIB ORANG TUA (Section 7)
------------------------------------------------------------ */
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "syarat-usia",
    question: "Berapa syarat usia minimal untuk mendaftar Playgroup (KB), TK A, dan TK B?",
    answer:
      "Kelompok Bermain (Playgroup) diperuntukkan bagi anak usia 3–4 tahun, TK A usia 4–5 tahun, dan TK B usia 5–6 tahun. Penempatan kelas juga memperhatikan kesiapan tumbuh kembang ananda melalui sesi observasi ringan yang hangat bersama guru.",
  },
  {
    id: "jam-belajar",
    question: "Bagaimana jadwal jam belajar harian dan aturan antar-jemput anak?",
    answer:
      "Kegiatan belajar berlangsung Senin–Jumat mulai pukul 07.30 WIB, diawali Morning Circle dan Shalat Dhuha berjamaah hingga pukul 11.30–13.00 WIB sesuai jenjang. Penjemputan dilakukan melalui serah terima langsung yang aman bersama guru piket kelas.",
  },
  {
    id: "trial-class",
    question: "Apakah tersedia Trial Class atau kunjungan observasi sekolah sebelum mendaftar?",
    answer:
      "Ya, orang tua bersama ananda dapat menjadwalkan kunjungan sekolah atau sesi observasi/trial ringan terlebih dahulu. Dengan begitu anak dapat merasa nyaman dengan suasana kelas, dan orang tua bisa berdiskusi langsung bersama guru.",
  },
  {
    id: "berkas-pendaftaran",
    question: "Apa saja berkas persyaratan pendaftaran murid baru?",
    answer:
      "Persyaratan administrasi meliputi fotokopi Kartu Keluarga (KK), Akta Kelahiran anak, KTP orang tua/wali, serta pas foto anak terbaru. Berkas fisik dapat dilengkapi secara bertahap saat proses daftar ulang di sekolah.",
  },
  {
    id: "promo-gelombang",
    question: "Bagaimana ketentuan Promo Gelombang 1 & Gelombang 2 Tahun Ajaran 2026/2027?",
    answer:
      "Gelombang 1 (November – Desember 2026) mendapatkan Potongan Rp 150.000,- serta Free SPP Juli 2027. Gelombang 2 (Januari – Maret 2027) mendapatkan Potongan Rp 150.000,-. Kuota rombongan belajar dibatasi agar pendampingan setiap anak tetap optimal.",
  },
  {
    id: "ekstrakurikuler",
    question:
      "Apakah kegiatan ekstrakurikuler (Panahan, Berkuda, Flying Fox, Outing) diikuti seluruh siswa?",
    answer:
      "Ya, di samping pembiasaan harian Shalat Dhuha, Mengaji Iqro', dan Sentra Belajar, sekolah menyelenggarakan ekstrakurikuler serta outing edukatif terjadwal bagi siswa dengan perlengkapan keamanan standar dan pendampingan penuh guru serta instruktur.",
  },
];

/* ------------------------------------------------------------
   NAVIGATION DRAWER: ACCORDIONS & QUICKLINKS
------------------------------------------------------------ */
export interface DrawerMenu {
  heading: string;
  items: { label: string; action: string }[];
}

export const drawerMenus: DrawerMenu[] = [
  {
    heading: "Tentang Kami",
    items: [
      { label: "Profil Sekolah", action: "tentang" },
      { label: "Keunggulan Kami", action: "keunggulan" },
      { label: "Fasilitas Sekolah", action: "keunggulan" },
      { label: "Guru & Staf", action: "tentang" },
    ],
  },
  {
    heading: "Pendaftaran PPDB",
    items: [
      { label: "Informasi PPDB", action: "ppdb-info" },
      { label: "Tanya Jawab (FAQ) PPDB", action: "faq" },
      { label: "Alur Pendaftaran", action: "ppdb-info" },
      { label: "Kunjungi Sekolah", action: "kunjungan" },
    ],
  },
  {
    heading: "Program Belajar",
    items: [
      { label: "Kelompok Bermain", action: "program" },
      { label: "TK A: Fondasi Karakter", action: "program" },
      { label: "TK B: Kesiapan SD & Tahfidz", action: "program" },
      { label: "Ekstrakurikuler", action: "program" },
    ],
  },
  {
    heading: "Kehidupan Sekolah",
    items: [
      { label: "Pembiasaan Ibadah & Akhlak", action: "kehidupan" },
      { label: "Ruang Kelas & Pojok Baca", action: "kehidupan" },
      { label: "Kegiatan & Perayaan", action: "berita" },
    ],
  },
  {
    heading: "Orang Tua & Berita",
    items: [
      { label: "Kata Orang Tua", action: "testimoni" },
      { label: "Berita & Kegiatan Terbaru", action: "berita" },
      { label: "Tanya Jawab (FAQ) PPDB", action: "faq" },
      { label: "Kemitraan Parenting", action: "berita" },
    ],
  },
];

export interface Quicklink {
  label: string;
  description: string;
  action: string;
}

export const quicklinks: Quicklink[] = [
  { label: "Info PPDB", description: "Kuota, syarat, dan alur pendaftaran", action: "ppdb-info" },
  { label: "FAQ PPDB", description: "Syarat usia, jadwal, berkas & promo gelombang", action: "faq" },
  { label: "Kurikulum", description: "Kurikulum Merdeka PAUD & Tahfidz", action: "kurikulum" },
  { label: "Hubungi WhatsApp", description: "Tim kami siap menjawab pertanyaan Anda", action: "whatsapp" },
];

/* ------------------------------------------------------------
   FOOTER: LINKS & TRUST EMBLEMS
------------------------------------------------------------ */
export const footerLinks = [
  { label: "Informasi PPDB", action: "ppdb-info" },
  { label: "Jadwalkan Kunjungan", action: "kunjungan" },
  { label: "Program & Kurikulum", action: "program" },
  { label: "Kata Orang Tua", action: "testimoni" },
  { label: "Tanya Jawab (FAQ)", action: "faq" },
];

export const trustEmblems = [
  "PAUD Terpadu Islami",
  "Kurikulum Merdeka",
  "Sekolah Ramah Anak",
  "Program Tahfidz Anak",
  "SPS Permata Hati",
];
