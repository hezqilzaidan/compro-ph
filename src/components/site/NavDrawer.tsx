"use client";

import { useCallback, useState } from "react";
import type { ComponentType } from "react";
import {
  AngleRight,
  ArrowRight,
  BookOpen,
  Call,
  Clock,
  DocumentText,
  Edit,
  HelpCircle,
  Location,
  Search,
  Whatsapp,
  Xmark,
} from "reicon-react";
import Logo from "./Logo";
import SafeImage from "./SafeImage";
import { useSiteUI } from "./ui-context";
import { drawerMenus, quicklinks, schoolInfo, waAskLink } from "@/data/schoolData";
import { useModalBehavior } from "./useModalBehavior";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface QuicklinkBadgeStyle {
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  bgClass: string;
  iconClass: string;
}

const quicklinkStyles: Record<string, QuicklinkBadgeStyle> = {
  "ppdb-info": {
    icon: DocumentText,
    bgClass: "bg-red-50",
    iconClass: "text-crimson",
  },
  faq: {
    icon: HelpCircle,
    bgClass: "bg-sky-50",
    iconClass: "text-sky-deep",
  },
  kurikulum: {
    icon: BookOpen,
    bgClass: "bg-amber-50",
    iconClass: "text-[#B45309]",
  },
  whatsapp: {
    icon: Whatsapp,
    bgClass: "bg-emerald-50",
    iconClass: "text-emerald",
  },
};

/**
 * Full-screen navigation drawer ("Warm Editorial PAUD" refinement):
 * - Soft white-to-ice-sky gradient canvas with restrained bottom-right cloud curve
 * - Left: quick search, logo-harmonized thin-icon quicklinks, and Mini PPDB Promo Card
 * - Right: 5 tactile primary accordions with hover highlight & rotating chevrons
 * - Bottom: slim anchored utility strip with location, hours, and WhatsApp link
 */
export default function NavDrawer({ open, onClose }: NavDrawerProps) {
  const { runAction } = useSiteUI();
  const [activeMenu, setActiveMenu] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useModalBehavior(open, handleClose);

  const handleAction = (action: string) => {
    handleClose();
    runAction(action);
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredQuicklinks = quicklinks.filter(
    (q) =>
      q.label.toLowerCase().includes(normalizedQuery) ||
      q.description.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
      role="dialog"
      aria-modal={open ? "true" : undefined}
      aria-label="Menu navigasi"
      aria-hidden={!open}
      inert={!open}
    >
      {/* Scrim */}
      <div
        className={`absolute inset-0 bg-obsidian/50 transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        className={`absolute inset-y-0 right-0 flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-white via-white to-[#F0F9FF] shadow-2xl transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Minimalist soft translucent cloud/horizon silhouette in bottom-right corner */}
        <svg
          aria-hidden="true"
          viewBox="0 0 640 320"
          fill="none"
          preserveAspectRatio="xMaxYMax slice"
          className="pointer-events-none absolute bottom-12 right-0 z-0 h-[260px] w-[480px] select-none opacity-65 md:h-[320px] md:w-[640px]"
        >
          <path
            d="M110 320C148 258 214 232 276 244C308 184 378 156 446 176C488 118 564 98 640 120V320H110Z"
            fill="#E3F4FD"
            fillOpacity="0.65"
          />
          <path
            d="M210 320C244 274 306 254 364 268C404 214 476 196 544 216C578 178 612 164 640 166V320H210Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
        </svg>

        {/* Drawer top bar (#081B33) */}
        <div className="relative z-10 flex h-[76px] shrink-0 items-center justify-between bg-primary-dark px-4 md:h-[92px] md:px-8">
          <Logo onNavigateHome={handleClose} />

          <div className="hidden items-center gap-7 lg:flex">
            <button
              type="button"
              onClick={() => handleAction("whatsapp")}
              className="group flex items-center gap-2 text-[13px] font-semibold text-white/85 transition-colors hover:text-white"
            >
              <Whatsapp
                className="h-[18px] w-[18px] text-white/65 transition-colors group-hover:text-sky"
              />
              Tanya Kami
            </button>
            <button
              type="button"
              onClick={() => handleAction("kunjungan")}
              className="group flex items-center gap-2 text-[13px] font-semibold text-white/85 transition-colors hover:text-white"
            >
              <Location
                className="h-[18px] w-[18px] text-white/65 transition-colors group-hover:text-sky"
              />
              Kunjungi Sekolah
            </button>
            <button
              type="button"
              onClick={() => handleAction("ppdb-info")}
              className="group flex items-center gap-2 text-[13px] font-semibold text-white/85 transition-colors hover:text-white"
            >
              <Edit
                className="h-[18px] w-[18px] text-white/65 transition-colors group-hover:text-sky"
              />
              Daftar PPDB
            </button>
          </div>

          {/* Refined rounded sky-blue close button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup menu navigasi"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-sky text-white transition-transform duration-300 ease-out hover:rotate-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
          >
            <Xmark className="h-6 w-6" />
          </button>
        </div>

        {/* Drawer scrollable middle body */}
        <div className="relative z-10 flex-1 overflow-y-auto" data-lenis-prevent>
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 py-8 md:px-8 md:py-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: search + icon quicklinks + Mini PPDB Promo Card */}
            <div className="lg:col-span-4">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari informasi…"
                  aria-label="Pencarian cepat"
                  className="w-full rounded-[10px] border border-border bg-white/90 py-3.5 pl-11 pr-4 text-sm text-obsidian outline-none transition-colors placeholder:text-muted/60 focus:border-sky focus:bg-white focus:ring-2 focus:ring-sky/20"
                />
              </div>

              <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                Quicklinks
              </p>
              <ul className="mt-3 space-y-1">
                {filteredQuicklinks.length === 0 && (
                  <li className="rounded-[10px] border border-dashed border-border px-4 py-4 text-sm text-muted">
                    Tidak ada hasil untuk &ldquo;{query}&rdquo;.
                  </li>
                )}
                {filteredQuicklinks.map((link) => {
                  const style = quicklinkStyles[link.action] ?? quicklinkStyles["faq"];
                  const BadgeIcon = style.icon;
                  return (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={() => handleAction(link.action)}
                        className="group flex w-full items-center gap-3.5 rounded-[12px] px-2.5 py-2.5 text-left transition-colors duration-200 hover:bg-sky-tint"
                      >
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${style.bgClass}`}
                        >
                          <BadgeIcon size={18} className={style.iconClass} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14.5px] font-bold text-primary transition-colors group-hover:text-sky-deep">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[12px] text-muted">
                            {link.description}
                          </span>
                        </span>
                        <AngleRight
                          className="h-[18px] w-[18px] shrink-0 text-sky opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Mini PPDB Promo Card anchoring left column (warm Montessori PAUD style matching PPDBModal) */}
              <div className="relative mt-6 overflow-hidden rounded-[18px] border border-sky/20 bg-gradient-to-br from-[#F4FAFE] via-[#EFF8FD] to-white shadow-sm">
                {/* Thin 4-color Montessori ribbon along the top edge */}
                <div className="flex h-1 w-full" aria-hidden="true">
                  <span className="flex-1 bg-sky" />
                  <span className="flex-1 bg-gold" />
                  <span className="flex-1 bg-crimson" />
                  <span className="flex-1 bg-emerald" />
                </div>

                {/* Subtle minimalist geometric sun, shapes & cloud motif tucked bottom-right */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 100"
                  fill="none"
                  className="pointer-events-none absolute bottom-0 right-0 h-24 w-44 select-none"
                >
                  <circle cx="146" cy="34" r="18" fill="#EAB308" fillOpacity="0.16" />
                  <circle cx="108" cy="30" r="4.5" fill="#009FE3" fillOpacity="0.2" />
                  <rect
                    x="94"
                    y="52"
                    width="9"
                    height="9"
                    rx="2.5"
                    transform="rotate(18 94 52)"
                    fill="#D91E2A"
                    fillOpacity="0.15"
                  />
                  <path
                    d="M72 100C84 78 106 70 126 78C136 60 158 54 180 64V100H72Z"
                    fill="#009FE3"
                    fillOpacity="0.09"
                  />
                  <path
                    d="M108 100C118 84 136 78 154 84C162 74 172 72 180 76V100H108Z"
                    fill="#FFFFFF"
                    fillOpacity="0.85"
                  />
                </svg>

                <div className="relative p-4">
                  <div className="overflow-hidden rounded-[13px] bg-white ring-2 ring-white shadow-xs">
                    <SafeImage
                      src="/images/hero.jpg"
                      alt="Siswa dan siswi SPS Permata Hati berseragam khas sekolah"
                      className="h-[116px] w-full object-cover object-[center_20%]"
                    />
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-crimson">
                      <span className="h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
                      PPDB 2026/2027
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10.5px] font-semibold text-primary ring-1 ring-slate-200/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
                      Playgroup · TK A · TK B
                    </span>
                  </div>

                  <p className="mt-2.5 text-[14.5px] font-bold leading-snug text-primary">
                    Potongan Rp 150.000 + Free SPP Juli 2027
                  </p>

                  <button
                    type="button"
                    onClick={() => handleAction("ppdb-info")}
                    className="group/promo mt-3.5 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-[12px] font-bold text-white transition-colors duration-200 hover:bg-sky"
                  >
                    <span>Daftar Sekarang</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/promo:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right column: 5 large primary accordions with tactile hover feedback */}
            <div className="lg:col-span-8">
              <div className="border-y border-border/80">
                {drawerMenus.map((menu, index) => {
                  const isOpen = activeMenu === index;
                  return (
                    <div key={menu.heading} className="border-b border-border/80 py-1.5 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => setActiveMenu(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center justify-between rounded-[12px] px-3 py-4 text-left transition-all duration-200 hover:bg-sky-tint hover:text-sky-deep md:-mx-4 md:w-[calc(100%+2rem)] md:px-4"
                      >
                        <span
                          className={`text-lg font-bold transition-colors duration-200 md:text-xl ${
                            isOpen
                              ? "text-sky-deep underline decoration-sky/40 underline-offset-8"
                              : "text-primary group-hover:text-sky-deep"
                          }`}
                        >
                          {menu.heading}
                        </span>
                        <AngleRight
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? "rotate-90 text-sky-deep"
                              : "text-sky group-hover:translate-x-1"
                          }`}
                        />
                      </button>

                      {/* Smooth vertical expand */}
                      <div
                        className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="space-y-1 pb-5 pt-1">
                            {menu.items.map((item) => (
                              <li key={item.label}>
                                <button
                                  type="button"
                                  onClick={() => handleAction(item.action)}
                                  className="block w-full border-l border-slate-200 py-2 pl-4 text-left text-[14.5px] text-body transition-colors hover:border-[#009FE3] hover:text-sky-deep"
                                >
                                  {item.label}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Utility Strip anchoring the drawer */}
        <div className="relative z-10 shrink-0 border-t border-slate-200/80 bg-white/85 px-6 py-4 backdrop-blur-sm md:px-12">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[13px] font-medium text-body">
            <span className="inline-flex items-center gap-2">
              <Location size={16} className="shrink-0 text-sky" />
              <span>Jatiwaringin, Pondokgede, Bekasi</span>
            </span>

            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="shrink-0 text-sky" />
              <span>{schoolInfo.hours}</span>
            </span>

            <a
              href={waAskLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-bold text-primary transition-colors hover:text-emerald"
            >
              <Call size={16} className="shrink-0 text-emerald" />
              <span>{schoolInfo.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
