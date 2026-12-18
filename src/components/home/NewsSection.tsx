"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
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
 * Section 5 — Berita, Agenda & Terhubung: BSJ 70/30 asymmetric dual-panel.
 * Left: news surface (#EFF8FD) — featured story + 2 secondary cards,
 * every card opens the Article detail modal (no dead links).
 * Right: sky-blue connect panel — activity post carousel + social buttons.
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
      {/* ---------------- Left panel — Berita & Kegiatan ---------------- */}
      <div className="flex-1 bg-sky-tint px-6 py-16 md:px-12 lg:rounded-tr-[15px] lg:py-16 lg:pl-20 lg:pr-12">
        <ScrollReveal>
          <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-sky md:text-[14px]">
            Informasi Terkini
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.15] text-primary md:text-[42px]">
            Berita &amp; Kegiatan Terbaru
          </h2>
        </ScrollReveal>

        {/* Featured story — horizontal split on md+ */}
        <ScrollReveal delayMs={70}>
          <button
            type="button"
            onClick={() => openArticle(featured.id)}
            className="group mt-10 grid w-full overflow-hidden rounded-[15px] bg-white text-left shadow-[0_20px_50px_rgba(11,37,69,0.08)] md:min-h-[340px] md:grid-cols-[1fr_320px]"
          >
          <div
            className={`relative ${
              featured.imageFit === "contain"
                ? "aspect-[16/9] bg-[#F4FAFE] md:aspect-auto"
                : "h-60 md:h-auto"
            }`}
          >
            <SafeImage
              src={featured.image}
              alt={featured.title}
              className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
                featured.imageFit === "contain" ? "object-contain" : "object-cover"
              }`}
            />
          </div>
          <div className="flex flex-col p-7">
            <div>
              <CategoryPill category={featured.category} color={featured.categoryColor} />
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted">
              <CalendarDays strokeWidth={1.6} className="h-4 w-4" />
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
                strokeWidth={1.6}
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
                    <CalendarDays strokeWidth={1.6} className="h-4 w-4" />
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

      {/* ---------------- Right panel — Terhubung Bersama Kami ---------------- */}
      <div className="relative w-full shrink-0 bg-sky px-6 py-16 text-white md:px-8 lg:w-[410px]">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24">
          {/* Header */}
          <ScrollReveal delayMs={40}>
            <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-white/85 md:text-[14px]">
              Terhubung Bersama Kami
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-snug md:text-3xl">
              Ikuti Keseharian Kami
            </h2>
            <p className="mt-1.5 text-[13.5px] font-semibold text-white/85">
              Galeri Kegiatan · WA {schoolInfo.whatsappDisplay}
            </p>
          </ScrollReveal>

          {/* Card 1 — Galeri Aktivitas Carousel */}
          <ScrollReveal delayMs={60}>
            <div className="overflow-hidden rounded-2xl border border-white/60 bg-white shadow-[0_18px_46px_rgba(8,27,51,0.2)]">
              <div className="p-3 pb-0">
                <div className="relative h-[205px] overflow-hidden rounded-xl bg-surface">
                  <SafeImage
                    src={post.image}
                    alt={post.caption}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
                    <CalendarDays strokeWidth={1.6} className="h-3.5 w-3.5 text-sky" />
                    {post.date}
                  </span>
                  <span className="absolute right-3 top-3 rounded-lg bg-primary/80 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-xs">
                    {postIndex + 1} / {socialPosts.length}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <p className="line-clamp-3 min-h-[58px] text-[13.5px] font-semibold leading-relaxed text-obsidian">
                  {post.caption}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3.5">
                  <div className="flex items-center gap-1.5">
                    {socialPosts.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setPostIndex(i)}
                        aria-label={`Lihat postingan ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === postIndex
                            ? "w-6 bg-sky"
                            : "w-1.5 bg-border hover:bg-sky/50"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => cyclePost(-1)}
                      aria-label="Postingan sebelumnya"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:border-sky hover:bg-sky-tint hover:text-sky-deep"
                    >
                      <ChevronLeft strokeWidth={1.7} className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cyclePost(1)}
                      aria-label="Postingan berikutnya"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:border-sky hover:bg-sky-tint hover:text-sky-deep"
                    >
                      <ChevronRight strokeWidth={1.7} className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 — Info Gelombang PPDB 2026/2027 */}
          <ScrollReveal delayMs={80}>
            <div className="rounded-2xl border border-white/60 bg-white p-6 text-primary shadow-[0_18px_46px_rgba(8,27,51,0.18)]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-deep">
                  Info PPDB 2026 / 2027
                </p>
                <span className="rounded-full bg-emerald/12 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald">
                  Dibuka
                </span>
              </div>
              <h3 className="mt-1.5 text-lg font-bold leading-snug text-primary">
                Jadwal &amp; Promo Gelombang
              </h3>

              <div className="mt-4 space-y-3">
                {ppdbWaves.map((wave) => (
                  <div
                    key={wave.name}
                    className="rounded-xl border border-border/80 bg-surface px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-primary">{wave.name}</span>
                      <span className="text-[11.5px] font-medium text-muted">{wave.period}</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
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
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-primary-dark"
                >
                  Daftar PPDB
                  <ArrowUpRight strokeWidth={1.8} className="h-3.5 w-3.5 text-sky" />
                </button>
                <a
                  href={waAskLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald px-3.5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-emerald/90"
                >
                  <MessageCircle strokeWidth={1.7} className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 — Rutinitas Harian Siswa */}
          <ScrollReveal delayMs={100}>
            <div className="rounded-2xl border border-white/25 bg-white/12 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                  Rutinitas Harian
                </p>
                <span className="text-[11.5px] font-semibold text-white/80">
                  Senin – Jumat
                </span>
              </div>

              <ol className="relative mt-4 space-y-3 border-l border-white/30 pl-4">
                {dailySchedule.map((slot) => (
                  <li key={slot.time} className="relative flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[20.5px] top-1.5 h-2 w-2 rounded-full bg-white ring-4 ring-sky"
                    />
                    <span className="w-11 shrink-0 text-[12px] font-bold tabular-nums text-white">
                      {slot.time}
                    </span>
                    <span className="text-[13px] font-medium leading-snug text-white/90">
                      {slot.activity}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>

          {/* Card 4 — Kunjungan & Lokasi Singkat */}
          <ScrollReveal delayMs={120}>
            <div className="rounded-2xl border border-white/25 bg-primary/18 p-6 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                Layanan &amp; Kunjungan Sekolah
              </p>

              <ul className="mt-3.5 space-y-2.5 text-[13px] text-white/95">
                <li className="flex items-start gap-2.5">
                  <Clock strokeWidth={1.7} className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>{schoolInfo.hours}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone strokeWidth={1.7} className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>{schoolInfo.whatsappDisplay} (Telp / WhatsApp)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin strokeWidth={1.7} className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>Jatiwaringin, Pondokgede, Kota Bekasi</span>
                </li>
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => openPpdb("kunjungan")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.06em] text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  Kunjungan
                  <ArrowUpRight strokeWidth={1.8} className="h-3.5 w-3.5" />
                </button>
                <a
                  href={schoolInfo.addressLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/40 bg-white/10 px-3 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:border-white hover:bg-white hover:text-sky-deep"
                >
                  Google Maps
                  <ArrowUpRight strokeWidth={1.8} className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Bottom active channel links (dead # links omitted automatically) */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {[
              { label: "WhatsApp", icon: MessageCircle, href: waAskLink },
              { label: "Google Maps", icon: MapPin, href: schoolInfo.addressLink },
              { label: "Instagram", icon: InstagramIcon, href: schoolInfo.instagram },
              { label: "Facebook", icon: FacebookIcon, href: schoolInfo.facebook },
              { label: "YouTube", icon: YoutubeIcon, href: schoolInfo.youtube },
            ]
              .filter(
                (social): social is { label: string; icon: typeof MessageCircle; href: string } =>
                  Boolean(social.href && social.href !== "#")
              )
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/35 bg-white/10 text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-sky-deep"
                >
                  <social.icon strokeWidth={1.6} className="h-[18px] w-[18px]" />
                </a>
              ))}
            <button
              type="button"
              onClick={() => openPpdb("info")}
              className="ml-auto text-[12px] font-bold uppercase tracking-[1px] text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Daftar PPDB →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
