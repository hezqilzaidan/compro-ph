"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Subtle stagger delay in milliseconds (capped at 180ms for crisp institutional feel). */
  delayMs?: number;
}

/**
 * Strictly one-way (`once: true`) scroll reveal.
 * Triggers early (80px before entering viewport), uses restrained institutional
 * motion (14px travel, 400ms), and NEVER fades content back out on scroll exit.
 */
export default function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealNow = () => setVisible(true);

    // Honor reduced motion or elements already within / above the pre-trigger band
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.getBoundingClientRect().top <= window.innerHeight + 80
    ) {
      const raf = requestAnimationFrame(revealNow);
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 80) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.05,
        // Generous top margin ensures anything scrolled past via anchor links is immediately revealed too
        rootMargin: "9999px 0px 80px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const clampedDelay = Math.min(Math.max(0, delayMs), 180);

  return (
    <div
      ref={ref}
      style={clampedDelay > 0 ? { transitionDelay: `${clampedDelay}ms` } : undefined}
      className={`transition-[opacity,transform] duration-400 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
        visible ? "translate-y-0 opacity-100" : "translate-y-[14px] opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
