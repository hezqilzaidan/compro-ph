"use client";

import { Whatsapp } from "reicon-react";
import { waAskLink } from "@/data/schoolData";

/**
 * Floating WhatsApp chat pill (bottom-right, respecting mobile safe areas).
 * Directs straight to the school's WhatsApp number from schoolData.ts.
 */
export default function WhatsAppPill() {
  return (
    <a
      href={waAskLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tanya PPDB via WhatsApp"
      title="Tanya PPDB via WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-white transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:bg-emerald/92 md:h-13 md:w-13"
    >
      <Whatsapp className="h-6 w-6 shrink-0" />
    </a>
  );
}
