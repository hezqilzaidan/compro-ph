"use client";

import { useState } from "react";
import type { ComponentType } from "react";
import type { IconProps } from "reicon-react";
import {
  AngleLeft,
  AngleRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Call,
  Clock,
  Location,
  Whatsapp,
} from "reicon-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/site/SocialIcons";
import {
  dailySchedule,
  newsItems,
  ppdbWaves,
  schoolInfo,
  socialPosts,
  waAskLink,
} from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import CategoryPill from "@/components/site/CategoryPill";
import AngledButton from "@/components/site/AngledButton";
import ScrollReveal from "@/components/site/ScrollReveal";
import { useSiteUI } from "@/components/site/ui-context";

/**
 * Section 5: Berita, Agenda & Terhubung (BSJ 70/30 asymmetric dual-panel).
 * Left: news surface (#EFF8FD), featured story + secondary cards,
 * every card opens the Article detail modal (no dead links).
 * Right: sky-blue connect panel with activity post carousel & quick info.
 */
export default function NewsSection() {
  const { openArticle, openPpdb } = useSiteUI();
  const [postIndex, setPostIndex] = useState(0);
  const [featured, ...secondary] = newsItems;
  const post = socialPosts[postIndex];

  const cyclePost = (direction: 1 | -1) =>
    setPostIndex(
      (i) => (i + direction + socialPosts.length) % socialPosts.length
    );

  return (
    <section
      id="berita"
      className="mx-auto flex max-w-[1440px] flex-col lg:flex-row"
    >
      {/* ---------------- Left panel: Berita & Kegiatan ---------------- */}
      <div className="flex-1 bg-sky-tint px-6 py-16 md:px-12 lg:rounded-tr-[15px] lg:py-16 lg:pl-20 lg:pr-12">
        <ScrollReveal>
          <h2 className="text-3xl font-bold leading-[1.15] text-primary md:text-[42px]">
            Berita &amp; Kegiatan Terbaru
          </h2>
        </ScrollReveal>

        {/* Featured story: horizontal split on md+ */}
        <ScrollReveal delayMs={70}>
          <button
            type="button"
            onClick={() => openArticle(featured.id)}
            className="group mt-10 grid w-full overflow-hidden rounded-[15px] bg-white text-left shadow-[0_20px_50px_rgba(11,37,69,0.08)] md:min-h-[340px] md:grid-cols-[1fr_320px]"
          >
            <div
              className={`relative ${featured.imageFit === "contain"
                ? "aspect-[16/9] bg-[#F4FAFE] md:aspect-auto"
                : "h-60 md:h-auto"
                }`}
            >
              <SafeImage
                src={featured.image}
                alt={featured.title}
                className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${featured.imageFit === "contain" ? "object-contain" : "object-cover"
                  }`}
              />
            </div>
            <div className="flex flex-col p-7">
              <div>
                <CategoryPill category={featured.category} color={featured.categoryColor} />
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted">
                <CalendarDays className="h-4 w-4" />
                {featured.date}
              </span>
              <h3 className="mt-2.5 text-lg font-bold leading-snug text-obsidian transition-colors group-hover:text-sky-deep md:text-xl">
                {featured.title}
              </h3>
              <p className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-body">
                {featured.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[12px] font-bold uppercase tracking-[1px] text-sky">
                Baca Selengkapnya
                <ArrowRight
                  className="h-4 w-4 text-crimson transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </button>
        </ScrollReveal>

        {/* 2 secondary story cards */}
        <ScrollReveal className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2" delayMs={120}>
          {secondary.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openArticle(item.id)}
              className="group relative h-[300px] overflow-hidden rounded-[15px] text-left"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <CategoryPill category={item.category} color={item.categoryColor} />
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/90">
                    <CalendarDays className="h-4 w-4" />
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[16px] font-bold leading-snug text-white md:text-[17px]">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </ScrollReveal>

        <ScrollReveal className="mt-9" delayMs={80}>
          <AngledButton variant="dark" onClick={() => openArticle(featured.id)}>
            Lihat Semua Berita
          </AngledButton>
        </ScrollReveal>
      </div>

      {/* ---------------- Right panel: Terhubung Bersama Kami ---------------- */}
      <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-b from-[#009FE3] via-[#008ED0] to-[#0077B6] px-6 py-16 text-white md:px-8 lg:w-[410px]">
        {/* Subtle Montessori geometric cloud & sun silhouette in top-right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 180"
          fill="none"
          className="pointer-events-none absolute right-0 top-0 h-44 w-64 select-none opacity-20"
        >
          <circle cx="222" cy="46" r="32" fill="#FFFFFF" />
          <circle cx="156" cy="36" r="7" fill="#FFFFFF" />
          <path
            d="M112 180C130 144 164 130 194 140C210 112 244 102 280 116V180H112Z"
            fill="#FFFFFF"
            fillOpacity="0.65"
          />
        </svg>

        <div className="relative z-10 flex flex-col gap-5 lg:sticky lg:top-24">
          {/* Clean Header */}
          <ScrollReveal delayMs={40}>
            <h2 className="text-2xl font-bold leading-snug tracking-tight md:text-[28px]">
              Ikuti Keseharian Kami
            </h2>
            <p className="mt-1.5 text-[13.5px] font-medium text-white/90">
              Galeri Kegiatan · WA {schoolInfo.whatsappDisplay}
            </p>
          </ScrollReveal>

          {/* Card 1: Galeri Aktivitas Carousel */}
          <ScrollReveal delayMs={60}>
            <div className="overflow-hidden rounded-[18px] bg-white text-primary shadow-[0_14px_38px_rgba(8,27,51,0.16)]">
              {/* Thin 4-color Montessori ribbon matching PPDBModal */}
              <div className="flex h-1 w-full" aria-hidden="true">
                <span className="flex-1 bg-sky" />
                <span className="flex-1 bg-gold" />
                <span className="flex-1 bg-crimson" />
                <span className="flex-1 bg-emerald" />
              </div>

              <div className="p-3.5 pb-0">
                <div className="relative h-[200px] overflow-hidden rounded-xl bg-surface">
                  <SafeImage
                    src={post.image}
                    alt={post.caption}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-xs">
                    <CalendarDays className="h-3.5 w-3.5 text-sky" />
                    {post.date}
                  </span>
                  <span className="absolute right-3 top-3 rounded-lg bg-primary/80 px-2.5 py-1 text-[10.5px] font-bold tabular-nums text-white backdrop-blur-xs">
                    {postIndex + 1} / {socialPosts.length}
                  </span>
                </div>
              </div>

              <div className="p-5 pt-4">
                <p className="line-clamp-3 min-h-[58px] text-[13.5px] font-semibold leading-relaxed text-obsidian">
                  {post.caption}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <div className="flex items-center gap-1.5">
                    {socialPosts.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setPostIndex(i)}
                        aria-label={`Lihat postingan ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === postIndex
                          ? "w-6 bg-sky"
                          : "w-1.5 bg-slate-200 hover:bg-sky/50"
                          }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => cyclePost(-1)}
                      aria-label="Postingan sebelumnya"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-primary transition-colors hover:border-sky hover:bg-sky-tint hover:text-sky-deep"
                    >
                      <AngleLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cyclePost(1)}
                      aria-label="Postingan berikutnya"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-primary transition-colors hover:border-sky hover:bg-sky-tint hover:text-sky-deep"
                    >
                      <AngleRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Info Gelombang PPDB 2026/2027 */}
          <ScrollReveal delayMs={80}>
            <div className="rounded-[18px] bg-white p-5.5 text-primary shadow-[0_14px_38px_rgba(8,27,51,0.16)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]"
                  >
                    <CalendarDays className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold leading-tight text-primary">
                      Jadwal &amp; Promo PPDB
                    </h3>
                    <p className="mt-0.5 text-[11.5px] font-medium text-muted">
                      Tahun Ajaran 2026 / 2027
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-emerald">
                  Dibuka
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {ppdbWaves.map((wave, idx) => (
                  <div
                    key={wave.name}
                    className="rounded-xl border border-slate-100 bg-[#F8FBFE] px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary">
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full ${idx === 0 ? "bg-sky" : "bg-gold"
                            }`}
                        />
                        {wave.name}
                      </span>
                      <span className="text-[11.5px] font-medium text-muted">{wave.period}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 pl-4">
                      <span className="text-[12.5px] font-bold text-crimson">
                        {wave.benefit}
                      </span>
                      {wave.bonus && (
                        <span className="rounded-md bg-primary px-2 py-0.5 text-[10.5px] font-bold text-white">
                          + {wave.bonus}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => openPpdb("info")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-primary-dark"
                >
                  Daftar PPDB
                  <ArrowUpRight className="h-3.5 w-3.5 text-sky" />
                </button>
                <a
                  href={waAskLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald px-3.5 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-emerald/90"
                >
                  <Whatsapp className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: Rutinitas Harian Siswa (Warm Montessori color-coded timeline) */}
          <ScrollReveal delayMs={100}>
            <div className="rounded-[18px] bg-white p-5.5 text-primary shadow-[0_14px_38px_rgba(8,27,51,0.14)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-deep"
                  >
                    <Clock className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold leading-tight text-primary">
                      Rutinitas Harian
                    </h3>
                    <p className="mt-0.5 text-[11.5px] font-medium text-muted">
                      Senin - Jumat
                    </p>
                  </div>
                </div>
              </div>

              <ol className="relative mt-4 space-y-3 border-l-2 border-slate-100 pl-4.5">
                {dailySchedule.map((slot, idx) => {
                  const dotColors = [
                    "bg-sky",
                    "bg-emerald",
                    "bg-gold",
                    "bg-crimson",
                    "bg-primary",
                  ];
                  return (
                    <li key={slot.time} className="relative flex items-baseline gap-3">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${dotColors[idx % dotColors.length]
                          }`}
                      />
                      <span className="w-11 shrink-0 text-[12px] font-bold tabular-nums text-primary">
                        {slot.time}
                      </span>
                      <span className="text-[13px] font-medium leading-snug text-body">
                        {slot.activity}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </ScrollReveal>

          {/* Card 4: Kunjungan & Lokasi Singkat */}
          <ScrollReveal delayMs={120}>
            <div className="relative overflow-hidden rounded-[18px] bg-[#F4FAFE] p-5.5 text-primary shadow-[0_14px_38px_rgba(8,27,51,0.14)]">
              {/* Subtle playful Montessori shapes tucked in top-right */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 80"
                fill="none"
                className="pointer-events-none absolute right-0 top-0 h-20 w-28 select-none"
              >
                <circle cx="96" cy="20" r="16" fill="#EAB308" fillOpacity="0.16" />
                <circle cx="66" cy="24" r="4" fill="#009FE3" fillOpacity="0.2" />
              </svg>

              <div className="relative flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-crimson"
                >
                  <Location className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <h3 className="text-[16px] font-bold leading-tight text-primary">
                    Kunjungan Sekolah
                  </h3>
                  <p className="mt-0.5 text-[11.5px] font-medium text-muted">
                    Lihat langsung suasana kelas
                  </p>
                </div>
              </div>

              <ul className="relative mt-4 space-y-2.5 text-[13px] text-body">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-deep" />
                  <span>{schoolInfo.hours}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Call className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                  <span>{schoolInfo.whatsappDisplay} (Telp / WhatsApp)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Location className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <span>Jatiwaringin, Pondokgede, Kota Bekasi</span>
                </li>
              </ul>

              <div className="relative mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => openPpdb("kunjungan")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-[12px] font-bold text-white transition-colors hover:bg-primary-dark"
                >
                  Jadwalkan
                  <ArrowUpRight className="h-3.5 w-3.5 text-sky" />
                </button>
                <a
                  href={schoolInfo.addressLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[12px] font-bold text-primary transition-colors hover:border-sky hover:text-sky-deep"
                >
                  Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Bottom active channel links (dead # links omitted automatically) */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {(
              [
                { label: "WhatsApp", icon: Whatsapp, href: waAskLink },
                { label: "Google Maps", icon: Location, href: schoolInfo.addressLink },
                { label: "Instagram", icon: InstagramIcon, href: schoolInfo.instagram },
                { label: "Facebook", icon: FacebookIcon, href: schoolInfo.facebook },
                { label: "YouTube", icon: YoutubeIcon, href: schoolInfo.youtube },
              ] as { label: string; icon: ComponentType<IconProps>; href: string | null }[]
            )
              .filter(
                (social): social is { label: string; icon: ComponentType<IconProps>; href: string } =>
                  Boolean(social.href && social.href !== "#")
              )
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/35 bg-white/12 text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-sky-deep"
                >
                  <social.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            <button
              type="button"
              onClick={() => openPpdb("info")}
              className="ml-auto text-[12px] font-bold uppercase tracking-[1px] text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Daftar PPDB →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
