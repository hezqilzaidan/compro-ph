"use client";

import type { ComponentType } from "react";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/site/SocialIcons";
import { footerLinks, schoolInfo, trustEmblems, waAskLink } from "@/data/schoolData";
import { mediaAssets } from "@/data/mediaAssets";
import SafeImage from "@/components/site/SafeImage";
import Logo from "@/components/site/Logo";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";

interface ChannelLink {
  label: string;
  icon: ComponentType<{ strokeWidth?: number; className?: string }>;
  href: string;
}

const candidateSocials: { label: string; icon: ChannelLink["icon"]; href: string | null }[] = [
  { label: "WhatsApp", icon: MessageCircle, href: waAskLink },
  { label: "Google Maps", icon: MapPin, href: schoolInfo.addressLink },
  { label: "Instagram", icon: InstagramIcon, href: schoolInfo.instagram },
  { label: "Facebook", icon: FacebookIcon, href: schoolInfo.facebook },
  { label: "YouTube", icon: YoutubeIcon, href: schoolInfo.youtube },
];

const activeChannels: ChannelLink[] = candidateSocials.filter(
  (item): item is ChannelLink => Boolean(item.href && item.href !== "#")
);

/**
 * Section 8 — Clean institutional footer over a full-bleed photo with a
 * deep #081B33/90 atmospheric tint, lazy-loaded mini Google Maps embed,
 * active channels only (no dead # links), plus the angled trust/institutional bar.
 * `year` is stamped by the server page to keep Date access out of the
 * client component (Next.js blocks unstable values during prerender).
 */
export default function Footer({ year }: { year: number }) {
  const { runAction } = useSiteUI();

  return (
    <footer id="kontak" data-nav-surface="dark" className="relative overflow-hidden">
      {/* Atmospheric photo backdrop */}
      <SafeImage
        src={mediaAssets.heroSlide4}
        alt="Halaman TKIT Permata Hati"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary-dark/90" />

      {/* Upper 3-column tier */}
      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-10 px-5 py-16 md:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Column 1 — Brand + Contact Details + Active Channels */}
        <ScrollReveal className="text-white lg:col-span-4">
          <Logo />
          <p className="mt-4 max-w-[300px] text-[13.5px] leading-relaxed text-white/75">
            {schoolInfo.tagline} — membangun generasi islami, cerdas, dan bahagia.
          </p>

          <ul className="mt-6 space-y-3.5 text-[14px] leading-relaxed text-white/85">
            <li className="flex items-start gap-3">
              <Clock strokeWidth={1.6} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-sky" />
              <span>{schoolInfo.hours}</span>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle
                strokeWidth={1.6}
                className="mt-0.5 h-[18px] w-[18px] shrink-0 text-sky"
              />
              <a
                href={waAskLink}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sky"
              >
                {schoolInfo.whatsappDisplay} (WhatsApp)
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail strokeWidth={1.6} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-sky" />
              <a
                href={`mailto:${schoolInfo.email}`}
                className="transition-colors hover:text-sky"
              >
                {schoolInfo.email}
              </a>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {activeChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={channel.label}
                className="inline-flex items-center gap-2 rounded-[10px] border border-white/25 bg-white/8 px-3.5 py-2 text-[12.5px] font-semibold text-white/90 transition-all duration-200 hover:border-sky hover:bg-sky hover:text-white"
              >
                <channel.icon strokeWidth={1.6} className="h-4 w-4 shrink-0" />
                <span>{channel.label}</span>
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Column 2 — Location + Lazy-Loaded Mini Google Maps Embed */}
        <ScrollReveal className="text-white lg:col-span-5" delayMs={60}>
          <h4 className="text-[12px] font-bold uppercase tracking-[0.2em] text-sky">
            Kunjungi Kami
          </h4>
          <p className="mt-4 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/85">
            <MapPin strokeWidth={1.6} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-sky" />
            <span>{schoolInfo.address}</span>
          </p>

          <div className="relative mt-4 h-[190px] w-full overflow-hidden rounded-[15px] border border-white/15 bg-white/5 shadow-lg">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 text-xs text-white/60"
            >
              <MapPin size={20} strokeWidth={1.6} className="text-sky/80" />
              <span>Memuat peta lokasi...</span>
            </div>
            <iframe
              src={schoolInfo.mapsEmbedUrl}
              title="Peta Lokasi TKIT / SPS Permata Hati Jatiwaringin Pondokgede Bekasi"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 block h-full w-full border-0"
              allowFullScreen
            />
          </div>

          <a
            href={schoolInfo.addressLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-sky transition-colors hover:text-white"
          >
            <span>Buka Rute di Google Maps</span>
            <ArrowRight
              strokeWidth={1.6}
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </ScrollReveal>

        {/* Column 3 — Quick Links */}
        <ScrollReveal className="text-white lg:col-span-3 lg:text-right" delayMs={120}>
          <h4 className="text-[12px] font-bold uppercase tracking-[0.2em] text-sky">
            Tautan Cepat
          </h4>
          <ul className="mt-5 space-y-3.5">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => runAction(link.action)}
                  className="group inline-flex items-center gap-2 text-[14px] font-medium text-white/85 transition-colors hover:text-white"
                >
                  <span className="h-px w-4 bg-sky/50 transition-all duration-300 group-hover:w-6 group-hover:bg-sky" />
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>

      {/* Bottom angled trust / institutional bar */}
      <div className="relative bg-[#051224]/90 py-8 lg:w-[96%] lg:[clip-path:polygon(0_0,97%_0,100%_100%,0_100%)]">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 px-8">
          {trustEmblems.map((emblem) => (
            <span
              key={emblem}
              className="flex cursor-default items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-white/85 transition-transform duration-300 hover:scale-105"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-sky" aria-hidden="true" />
              {emblem}
            </span>
          ))}
        </div>
        <p className="mt-6 text-center text-[12px] text-white/50">
          © {year} {schoolInfo.name} · {schoolInfo.nameShort} — Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
