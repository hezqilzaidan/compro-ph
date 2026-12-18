import { waAskLink } from "@/data/schoolData";
import type { PPDBPurpose } from "@/components/site/PPDBModal";

/**
 * Central action router used by the header, drawer, hero CTAs, and footer:
 * maps human-readable action keys to scroll targets, PPDB modal purposes,
 * or external WhatsApp links — so no interactive element ever dead-ends.
 */

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof window !== "undefined" && window.__lenis) {
    window.__lenis.scrollTo(el, { offset: id === "beranda" ? 0 : -92, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function performSiteAction(action: string, openPpdb: (purpose: PPDBPurpose) => void) {
  switch (action) {
    case "ppdb-info":
      openPpdb("info");
      return;
    case "kunjungan":
      openPpdb("kunjungan");
      return;
    case "whatsapp":
      window.open(waAskLink, "_blank", "noopener,noreferrer");
      return;
    default:
      // "tentang" lives on the keunggulan section; other keys match element ids.
      scrollToSection(action === "tentang" ? "keunggulan" : action);
  }
}
