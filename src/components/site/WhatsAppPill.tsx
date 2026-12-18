"use client";

import { MessageCircle } from "lucide-react";
import { waAskLink } from "@/data/schoolData";

/**
 * Floating WhatsApp chat pill — bottom-right, respecting mobile safe areas.
 * Directs straight to the school's WhatsApp number from schoolData.ts.
 */
export default function WhatsAppPill() {
  return (
    <a
      href={waAskLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tanya PPDB via WhatsApp"
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald p-0 text-white shadow-[0_12px_32px_rgba(21,122,75,0.35)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-emerald/95 hover:shadow-[0_16px_40px_rgba(21,122,75,0.45)] sm:h-auto sm:w-auto sm:gap-2.5 sm:px-5 sm:py-3"
    >
      <MessageCircle strokeWidth={1.6} className="h-5 w-5 shrink-0" />
      <span className="hidden text-[13px] font-bold tracking-wide sm:inline">Tanya PPDB</span>
    </a>
  );
}
