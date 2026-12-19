import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://spspermatahati.vercel.app";
const ogImagePath = "/images/tkit_permata_hati_all_school_closeup_1797607795368.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SPS Permata Hati | PAUD Islam Terpadu Bekasi",
  description:
    "Satuan PAUD Sejenis (SPS) Permata Hati: pendidikan anak usia dini Islam terpadu yang memadukan akhlakul karimah, eksplorasi aktif, dan kasih sayang. Informasi PPDB, program belajar, dan jadwal kunjungan sekolah.",
  keywords: [
    "SPS Permata Hati",
    "PAUD Islam Terpadu",
    "PAUD Bekasi",
    "Playgroup",
    "PPDB PAUD",
    "Tahfidz Anak",
  ],
  openGraph: {
    title: "SPS Permata Hati | PAUD Islam Terpadu Bekasi",
    description:
      "Menumbuhkan generasi islami, cerdas & bahagia. Informasi PPDB, program belajar, dan jadwal kunjungan sekolah di SPS Permata Hati.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: "SPS Permata Hati | PAUD Islam Terpadu Bekasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SPS Permata Hati | PAUD Islam Terpadu Bekasi",
    description:
      "Menumbuhkan generasi islami, cerdas & bahagia. Informasi PPDB, program belajar, dan jadwal kunjungan sekolah di SPS Permata Hati.",
    images: [ogImagePath],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
