"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Location, Whatsapp } from "reicon-react";
import Logo from "./Logo";
import NavDrawer from "./NavDrawer";
import { useSiteUI } from "./ui-context";
import { waAskLink } from "@/data/schoolData";

const primaryNavLinks = [
  { label: "Program", action: "program" },
  { label: "Keunggulan", action: "keunggulan" },
  { label: "Kurikulum", action: "kurikulum" },
  { label: "Berita", action: "berita" },
] as const;

type NavAction = (typeof primaryNavLinks)[number]["action"];

interface PillMetrics {
  left: number;
  width: number;
  visible: boolean;
}

/**
 * Headroom scroll-aware institutional navbar:
 *  - scrollY <= 40                               : light high-contrast top state over bright Hero
 *  - Scrolling down (scrollY > 120, delta > 10)  : slides cleanly out (-translate-y-full, 200ms)
 *  - Scrolling up   (delta > 10)                 : slides back (translate-y-0) with solid #0B2545 navy
 *  - Auto-hide disabled while any drawer or modal overlay is open
 *  - Center pill navigation visible from `lg` (1024px+) so laptop viewports never lose nav links
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<NavAction | null>(null);
  const [hoveredSection, setHoveredSection] = useState<NavAction | null>(null);
  const [pill, setPill] = useState<PillMetrics>({ left: 0, width: 0, visible: false });
  const navTrackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Partial<Record<NavAction, HTMLButtonElement | null>>>({});
  const lastScrollYRef = useRef(0);
  const hasOverlayRef = useRef(false);

  const { drawerOpen, openDrawer, closeDrawer, hasOpenOverlay, openPpdb, runAction } = useSiteUI();

  useEffect(() => {
    hasOverlayRef.current = hasOpenOverlay;
    if (hasOpenOverlay) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [hasOpenOverlay]);

  const currentFocus: NavAction | null = hoveredSection ?? activeSection;

  const measurePill = useCallback((target: NavAction | null) => {
    const track = navTrackRef.current;
    const btn = target ? itemRefs.current[target] : null;
    if (!track || !btn) {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const left = btn.offsetLeft;
    const width = btn.offsetWidth;
    setPill((prev) =>
      prev.left === left && prev.width === width && prev.visible
        ? prev
        : { left, width, visible: true }
    );
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => measurePill(currentFocus));
    return () => cancelAnimationFrame(raf);
  }, [currentFocus, scrolled, measurePill]);

  useEffect(() => {
    let ticking = false;
    let rafId = 0;

    const evaluate = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      // Headroom hide-on-scroll-down / reveal-on-scroll-up with 10px deadband
      if (y <= 40 || hasOverlayRef.current) {
        setVisible(true);
        lastScrollYRef.current = y;
      } else if (y > 120 && y - lastScrollYRef.current > 10) {
        setVisible(false);
        lastScrollYRef.current = y;
      } else if (lastScrollYRef.current - y > 10) {
        setVisible(true);
        lastScrollYRef.current = y;
      }

      // Scroll-spy for the fluid pill indicator
      const spyY = window.innerHeight * 0.34;
      let detected: NavAction | null = null;
      for (const item of primaryNavLinks) {
        const sec = document.getElementById(item.action);
        if (!sec) continue;
        const rect = sec.getBoundingClientRect();
        if (rect.top <= spyY && rect.bottom >= 100) {
          detected = item.action;
        }
      }
      setActiveSection(detected);
      ticking = false;
    };

    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(evaluate);
    };

    lastScrollYRef.current = window.scrollY;
    rafId = requestAnimationFrame(evaluate);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const isDarkSurface = scrolled;

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        data-visible={visible ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-200 ease-linear ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div
          className={`relative transition-colors duration-300 ${
            isDarkSurface
              ? "border-b border-white/10 bg-primary shadow-[0_12px_32px_rgba(11,37,69,0.28)]"
              : "border-b border-slate-200/60 bg-white/85 backdrop-blur-md"
          }`}
        >
          <div
            className={`mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 transition-all duration-300 md:px-8 ${
              scrolled ? "h-[68px] md:h-[72px]" : "h-[74px] md:h-[82px]"
            }`}
          >
            {/* Left: borderless transparent logo (dark ink over bright Hero, white stroke when scrolled) */}
            <Logo tone={isDarkSurface ? "light" : "dark"} compact={scrolled} />

            {/* Center: fluid pill navigation visible from lg (1024px+) */}
            <nav className="hidden lg:flex" aria-label="Navigasi seksi">
              <div
                ref={navTrackRef}
                onMouseLeave={() => setHoveredSection(null)}
                className={`relative flex items-center rounded-full p-1 transition-colors duration-300 ${
                  isDarkSurface
                    ? "bg-white/10 ring-1 ring-white/15 backdrop-blur-md"
                    : "border border-slate-200/80 bg-white/85 shadow-2xs backdrop-blur-md"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-1 top-1 rounded-full transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                    isDarkSurface ? "bg-white" : "bg-sky-tint"
                  } ${pill.visible ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
                  style={{ left: `${pill.left}px`, width: `${pill.width}px` }}
                />

                {primaryNavLinks.map((item) => {
                  const isSelected = currentFocus === item.action;
                  return (
                    <button
                      key={item.action}
                      ref={(el) => {
                        itemRefs.current[item.action] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setHoveredSection(item.action)}
                      onFocus={() => setHoveredSection(item.action)}
                      onBlur={() => setHoveredSection(null)}
                      onClick={() => {
                        setActiveSection(item.action);
                        runAction(item.action);
                      }}
                      className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-semibold tracking-wide transition-colors duration-200 xl:px-4 ${
                        isDarkSurface
                          ? isSelected
                            ? "text-primary"
                            : "text-white/90 hover:text-white"
                          : isSelected
                            ? "text-sky-deep"
                            : "text-primary hover:text-sky-deep"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Right: utility actions, crisp high-contrast CTA & 3-bar menu trigger */}
            <nav className="flex items-center gap-3 md:gap-4" aria-label="Navigasi utama">
              <div className="hidden items-center gap-4 xl:flex">
                <button
                  type="button"
                  onClick={() => window.open(waAskLink, "_blank", "noopener,noreferrer")}
                  className={`group flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${
                    isDarkSurface
                      ? "text-white/85 hover:text-white"
                      : "text-primary/85 hover:text-emerald"
                  }`}
                >
                  <Whatsapp
                    className={`h-[17px] w-[17px] transition-colors ${
                      isDarkSurface
                        ? "text-white/75 group-hover:text-sky"
                        : "text-emerald"
                    }`}
                  />
                  Tanya Kami
                </button>
                <button
                  type="button"
                  onClick={() => openPpdb("kunjungan")}
                  className={`group flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${
                    isDarkSurface
                      ? "text-white/85 hover:text-white"
                      : "text-primary/85 hover:text-sky-deep"
                  }`}
                >
                  <Location
                    className={`h-[17px] w-[17px] transition-colors ${
                      isDarkSurface
                        ? "text-white/75 group-hover:text-sky"
                        : "text-sky-deep"
                    }`}
                  />
                  Kunjungi
                </button>
              </div>

              <button
                type="button"
                onClick={() => openPpdb("info")}
                className={`group hidden items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold tracking-[0.03em] shadow-xs transition-all duration-200 sm:inline-flex ${
                  isDarkSurface
                    ? "bg-white text-primary hover:bg-sky hover:text-white"
                    : "bg-primary text-white hover:bg-sky"
                }`}
              >
                <span>Daftar PPDB</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <span
                aria-hidden="true"
                className={`hidden h-5 w-px sm:block ${
                  isDarkSurface ? "bg-white/25" : "bg-slate-200"
                }`}
              />

              <button
                type="button"
                onClick={openDrawer}
                aria-label="Buka menu navigasi"
                aria-expanded={drawerOpen}
                className="group flex h-10 w-[40px] flex-col items-end justify-center gap-[6px] p-1 outline-none focus-visible:ring-2 focus-visible:ring-sky"
              >
                <span
                  className={`h-[2.5px] w-full rounded-full transition-all duration-300 ease-out group-hover:w-[78%] ${
                    isDarkSurface ? "bg-white" : "bg-primary"
                  }`}
                />
                <span
                  className={`h-[2.5px] w-[76%] rounded-full transition-all duration-300 ease-out group-hover:w-full ${
                    isDarkSurface ? "bg-white" : "bg-primary"
                  }`}
                />
                <span
                  className={`h-[2.5px] w-[54%] rounded-full transition-all duration-300 ease-out group-hover:w-[78%] ${
                    isDarkSurface ? "bg-white" : "bg-primary"
                  }`}
                />
              </button>
            </nav>
          </div>
        </div>
      </header>

      <NavDrawer open={drawerOpen} onClose={closeDrawer} />
    </>
  );
}
