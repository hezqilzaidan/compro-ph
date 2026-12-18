/**
 * ============================================================
 *  TKIT PERMATA HATI — CENTRALIZED MEDIA ASSET MANIFEST
 * ============================================================
 *  Single source of truth for every image slot on the website.
 *  All assets live in `/public/images/`.
 *
 *  `SafeImage` (components/site/SafeImage.tsx) falls back to a
 *  branded placeholder if a path ever 404s, so the site stays
 *  intact while new photography is added or replaced.
 * ============================================================
 */

export const mediaAssets = {
  /* ---------- Identity ---------- */
  logo: "/images/logo.jpg", // READY ASSET
  logoTransparent: "/images/logo-transparent.png", // READY ASSET (for light glass surfaces)
  logoLightStroke: "/images/logo-light-stroke.png", // READY ASSET (crisp white contour stroke for dark surfaces)

  /* ---------- Hero Slides (Section 0) ---------- */
  heroSlide1: "/images/hero.jpg", // READY ASSET
  heroSlide2: "/images/pembelajaran2.jpg", // READY ASSET
  heroSlide3: "/images/mengaji.jpg", // READY ASSET
  heroSlide4: "/images/upacaraa.jpg", // READY ASSET

  /* ---------- Learning, Mengaji, PPDB, News & Facilities ---------- */
  ppdbBanner: "/images/ppdb.png", // READY ASSET
  allSchoolCloseup: "/images/tkit_permata_hati_all_school_closeup_1797607795368.jpg", // READY ASSET
  newsFamilyGathering: "/images/news-Family%20Gathering%20SPS%20Permata%20Hati.jpg", // READY ASSET
  newsPemadam: "/images/news-pemadam.jpg", // READY ASSET
  newsLombaHafalan: "/images/news-Perwakilan%20Lomba%20Hafalan%20Al%20Quran%20Gebyar%20PAUD.jpg", // READY ASSET
  newsMorningDhuha: "/images/news-Morning%20Circle%20Dhuha%20time%20every%20day.jpg", // READY ASSET
  mengaji: "/images/mengaji.jpg", // READY ASSET
  pembelajaran: "/images/pembelajaran.jpg", // READY ASSET
  pembelajaran2: "/images/pembelajaran2.jpg", // READY ASSET
  classroomInterior: "/images/ruangan%20kelas.jpg", // READY ASSET
  upacara: "/images/upacaraa.jpg", // READY ASSET

  /* ---------- Ekstrakurikuler (Eskul) & Aktivitas ---------- */
  eskulBerkuda: "/images/eskul/eskul-berkuda.jpg", // READY ASSET
  eskulCamping: "/images/eskul/eskul-camping.jpg", // READY ASSET
  eskulPanahan: "/images/eskul/eskul-panahan.jpg", // READY ASSET
  eskulFlyingFox: "/images/eskul/eskul-flyingfox.jpg", // READY ASSET
  bercocokTanam: "/images/bercocoktanam.jpg", // READY ASSET

  /* ---------- Partner Logos (Transparent PNGs) ---------- */
  partnerKemendikdasmen: "/images/partners/kemendikdasmen.png", // READY ASSET
  partnerHimpaudi: "/images/partners/himpaudi.png", // READY ASSET
  partnerUcare: "/images/partners/ucare-indonesia.png", // READY ASSET
  partnerQudwah: "/images/partners/qudwah-indonesia.png", // READY ASSET
  partnerBaznas: "/images/partners/baznas.png", // READY ASSET
} as const;

export type MediaAssetKey = keyof typeof mediaAssets;

/**
 * Branded inline-SVG placeholder used by `SafeImage` when an asset 404s.
 * Deep-navy canvas, subtle sky 8-point star lattice, school wordmark —
 * so even a missing file reads as intentional.
 */
export const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#0B2545"/>
      <g fill="none" stroke="#009FE3" stroke-opacity="0.16" stroke-width="1.5">
        <path d="M400 90 L424 266 L600 300 L424 334 L400 510 L376 334 L200 300 L376 266 Z"/>
        <circle cx="400" cy="300" r="40"/>
      </g>
      <text x="400" y="565" font-family="Arial, sans-serif" font-size="26" fill="#FFFFFF" fill-opacity="0.9" text-anchor="middle" letter-spacing="6">TKIT PERMATA HATI</text>
    </svg>`
  );
