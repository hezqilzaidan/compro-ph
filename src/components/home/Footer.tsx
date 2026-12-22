"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import type { IconProps } from "reicon-react";
import {
  ArrowRight,
  Clock,
  Location,
  Sms,
  Whatsapp,
} from "reicon-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/site/SocialIcons";
import { footerLinks, schoolInfo, waAskLink } from "@/data/schoolData";
import Logo from "@/components/site/Logo";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";

interface ChannelLink {
  label: string;
  icon: ComponentType<IconProps>;
  href: string;
  accentClass: string;
}

const candidateSocials: {
  label: string;
  icon: ChannelLink["icon"];
  href: string | null;
  accentClass: string;
}[] = [
  {
    label: "WhatsApp",
    icon: Whatsapp,
    href: waAskLink,
    accentClass: "border-emerald/25 bg-emerald-50/80 text-emerald hover:bg-emerald hover:text-white",
  },
  {
    label: "Google Maps",
    icon: Location,
    href: schoolInfo.addressLink,
    accentClass: "border-slate-200 bg-white text-primary hover:border-sky hover:text-sky-deep",
  },
  {
    label: "Instagram",
    icon: InstagramIcon,
    href: schoolInfo.instagram,
    accentClass: "border-slate-200 bg-white text-primary hover:border-sky hover:text-sky-deep",
  },
  {
    label: "Facebook",
    icon: FacebookIcon,
    href: schoolInfo.facebook,
    accentClass: "border-slate-200 bg-white text-primary hover:border-sky hover:text-sky-deep",
  },
  {
    label: "YouTube",
    icon: YoutubeIcon,
    href: schoolInfo.youtube,
    accentClass: "border-slate-200 bg-white text-primary hover:border-sky hover:text-sky-deep",
  },
];

const activeChannels: ChannelLink[] = candidateSocials.filter(
  (item): item is ChannelLink => Boolean(item.href && item.href !== "#")
);

/**
 * Section 8: Warm, airy modern PAUD institutional footer.
 * Features a soft curved cloud-horizon top edge, subtle 4-color Montessori ribbon,
 * clean light surface with dark navy typography, framed lazy-loaded Google Maps card,
 * and active channels only (zero dead # links, zero heavy corporate dark slab).
 */
export default function Footer({ year }: { year: number }) {
  const { runAction } = useSiteUI();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <footer
      id="kontak"
      data-nav-surface="light"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FD] via-[#F6FBFE] to-white text-primary"
    >
      {/* Gentle curved sky-cloud top transition from the white FAQ section */}
      <div className="pointer-events-none relative w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="block h-10 w-full md:h-16"
        >
          <path
            d="M0 0H1440V22C1270 64 1090 10 900 40C710 70 530 14 340 46C190 70 85 44 0 28V0Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Restrained Montessori sun & geometric cloud accent tucked softly top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 180"
        fill="none"
        className="pointer-events-none absolute right-0 top-10 h-40 w-72 select-none opacity-80 md:h-48 md:w-88"
      >
        <circle cx="292" cy="48" r="28" fill="#EAB308" fillOpacity="0.14" />
        <circle cx="228" cy="42" r="6" fill="#009FE3" fillOpacity="0.18" />
        <rect
          x="202"
          y="78"
          width="13"
          height="13"
          rx="3.5"
          transform="rotate(18 202 78)"
          fill="#D91E2A"
          fillOpacity="0.12"
        />
        <path
          d="M170 180C188 144 224 130 256 140C272 112 310 102 360 116V180H170Z"
          fill="#FFFFFF"
          fillOpacity="0.7"
        />
      </svg>

      {/* Main 3-column editorial content */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 pb-20 pt-8 md:px-8 md:pb-14 md:pt-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity + Warm Contact Info */}
          <ScrollReveal className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-body">
              Lingkungan belajar PAUD Islam Terpadu yang hangat, aman, dan menyenangkan untuk
              langkah awal buah hati Anda.
            </p>

            <ul className="mt-6 space-y-3 text-[13.5px] text-body">
              <li className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-deep"
                >
                  <Clock className="h-4 w-4" />
                </span>
                <span>{schoolInfo.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald"
                >
                  <Whatsapp className="h-4 w-4" />
                </span>
                <a
                  href={waAskLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary transition-colors hover:text-emerald"
                >
                  {schoolInfo.whatsappDisplay} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]"
                >
                  <Sms className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${schoolInfo.email}`}
                  className="transition-colors hover:text-sky-deep"
                >
                  {schoolInfo.email}
                </a>
              </li>
            </ul>
          </ScrollReveal>

          {/* Column 2: Clean Left-Aligned Navigation + Active Channels */}
          <ScrollReveal className="lg:col-span-3" delayMs={50}>
            <h4 className="text-[15px] font-bold text-primary">Navigasi</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => runAction(link.action)}
                    className="text-[14px] font-medium text-body transition-colors hover:text-sky-deep"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {activeChannels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={channel.label}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[12.5px] font-semibold transition-all duration-200 ${channel.accentClass}`}
                >
                  <channel.icon className="h-4 w-4 shrink-0" />
                  <span>{channel.label}</span>
                </a>
              ))}
            </div>
          </ScrollReveal>

          {/* Column 3: Framed White Location & Lazy-Loaded Map Card (no transform wrapper around iframe) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_14px_38px_rgba(11,37,69,0.06)]">
              {/* Thin 4-color Montessori ribbon matching PPDBModal & News sidebar */}
              <div className="flex h-1 w-full" aria-hidden="true">
                <span className="flex-1 bg-sky" />
                <span className="flex-1 bg-gold" />
                <span className="flex-1 bg-crimson" />
                <span className="flex-1 bg-emerald" />
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-crimson"
                  >
                    <Location className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[15px] font-bold leading-tight text-primary">
                      Lokasi Sekolah
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-body">
                      {schoolInfo.address}
                    </p>
                  </div>
                </div>

                <div className="relative mt-4 h-[200px] w-full overflow-hidden rounded-[14px] border border-slate-200/70 bg-sky-tint/60 sm:h-[185px]">
                  {!mapLoaded && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 text-xs text-muted"
                    >
                      <Location size={20} className="text-sky" />
                      <span>Memuat peta lokasi...</span>
                    </div>
                  )}
                  <iframe
                    src={schoolInfo.mapsEmbedUrl}
                    title="Peta Lokasi SPS Permata Hati Jatiwaringin Pondokgede Bekasi"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    width="100%"
                    height="100%"
                    onLoad={() => setMapLoaded(true)}
                    className="absolute inset-0 z-10 block h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                <a
                  href={schoolInfo.addressLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-sky-deep transition-colors hover:text-primary"
                >
                  <span>Buka Rute di Google Maps</span>
                  <ArrowRight className="h-4 w-4 text-crimson transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Copyright & Institutional Note */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-7 text-center sm:mt-12 sm:flex-row sm:gap-4 sm:pr-14 sm:text-left">
          <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-3">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-sky" />
              <span className="h-2 w-2 rounded-full bg-gold" />
              <span className="h-2 w-2 rounded-full bg-crimson" />
              <span className="h-2 w-2 rounded-full bg-emerald" />
            </span>
            <p className="text-[12.5px] font-medium leading-relaxed text-muted">
              © {year} {schoolInfo.name}. Seluruh hak cipta dilindungi.
            </p>
          </div>

          <p className="text-[12px] font-medium leading-relaxed text-muted sm:text-[12.5px]">
            PAUD Islam Terpadu · Kurikulum Merdeka · Sekolah Ramah Anak
          </p>
        </div>
      </div>
    </footer>
  );
}
