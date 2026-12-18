"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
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
 *  - scrollY <= 40                               : visible, transparent/frosted over hero
 *  - Scrolling down (scrollY > 120, delta > 10)  : slides cleanly out (-translate-y-full, 200ms)
 *  - Scrolling up   (delta > 10)                 : slides back (translate-y-0) with solid #0B2545 navy
 *  - Auto-hide disabled while any drawer or modal overlay is open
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

  return (
    <>
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="nav-goo-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <header
        data-scrolled={scrolled ? "true" : "false"}
        data-visible={visible ? "true" : "false"}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-200 ease-linear ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Subtle top dark gradient scrim — only while transparent over the hero */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 via-black/20 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-0" : "opacity-100"
          }`}
        />

        <div
          className={`relative transition-colors duration-300 ${
            scrolled
              ? "border-b border-white/10 bg-primary shadow-[0_12px_32px_rgba(11,37,69,0.28)]"
              : "bg-transparent"
          }`}
        >
          <div
            className={`mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 transition-all duration-300 md:px-10 ${
              scrolled ? "h-[68px] md:h-[72px]" : "h-[78px] md:h-[88px]"
            }`}
          >
            {/* Left — borderless transparent logo with modern white stroke + hairline */}
            <Logo tone="light" compact={scrolled} />

            {/* Center — fluid GooeyNav-inspired pill track (desktop xl+) */}
            <nav className="hidden xl:block" aria-label="Navigasi seksi">
              <div
                ref={navTrackRef}
                onMouseLeave={() => setHoveredSection(null)}
                className="relative flex items-center rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur-md"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ filter: "url(#nav-goo-filter)" }}
                >
                  <span
                    className={`absolute bottom-1 top-1 rounded-full bg-white transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                      pill.visible ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    }`}
                    style={{ left: `${pill.left}px`, width: `${pill.width}px` }}
                  />
                  <span
                    className={`absolute bottom-1 top-1 rounded-full bg-white shadow-[0_4px_16px_rgba(255,255,255,0.32)] transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1.16,0.36,1)] ${
                      pill.visible ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    }`}
                    style={{ left: `${pill.left}px`, width: `${pill.width}px` }}
                  />
                </div>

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
                      className={`relative z-10 rounded-full px-4 py-1.5 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                        isSelected ? "text-primary" : "text-white/90 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Right — utility actions, crisp CTA & asymmetrical 3-bar menu trigger */}
            <nav className="flex items-center gap-4 md:gap-5" aria-label="Navigasi utama">
              <div className="hidden items-center gap-5 lg:flex">
                <button
                  type="button"
                  onClick={() => window.open(waAskLink, "_blank", "noopener,noreferrer")}
                  className="group flex items-center gap-1.5 text-[13px] font-semibold text-white/85 transition-colors hover:text-white"
                >
                  <MessageSquare
                    strokeWidth={1.6}
                    className="h-[17px] w-[17px] text-white/70 transition-colors group-hover:text-sky"
                  />
                  Tanya Kami
                </button>
                <button
                  type="button"
                  onClick={() => openPpdb("kunjungan")}
                  className="group flex items-center gap-1.5 text-[13px] font-semibold text-white/85 transition-colors hover:text-white"
                >
                  <MapPin
                    strokeWidth={1.6}
                    className="h-[17px] w-[17px] text-white/70 transition-colors group-hover:text-sky"
                  />
                  Kunjungi
                </button>
                <button
                  type="button"
                  onClick={() => openPpdb("info")}
                  className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12.5px] font-bold uppercase tracking-[0.06em] text-primary shadow-sm transition-all duration-200 hover:bg-sky hover:text-white"
                >
                  Daftar PPDB
                  <ArrowUpRight
                    strokeWidth={1.8}
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </div>

              <span aria-hidden="true" className="hidden h-5 w-px bg-white/25 lg:block" />

              <button
                type="button"
                onClick={openDrawer}
                aria-label="Buka menu navigasi"
                aria-expanded={drawerOpen}
                className="group flex h-10 w-[42px] flex-col items-end justify-center gap-[6px] p-1 outline-none focus-visible:ring-2 focus-visible:ring-sky"
              >
                <span className="h-[2.5px] w-full rounded-full bg-white transition-all duration-300 ease-out group-hover:w-[78%]" />
                <span className="h-[2.5px] w-[76%] rounded-full bg-white transition-all duration-300 ease-out group-hover:w-full" />
                <span className="h-[2.5px] w-[54%] rounded-full bg-white transition-all duration-300 ease-out group-hover:w-[78%]" />
              </button>
            </nav>
          </div>
        </div>
      </header>

      <NavDrawer open={drawerOpen} onClose={closeDrawer} />
    </>
  );
}
