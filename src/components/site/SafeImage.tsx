"use client";

/* eslint-disable @next/next/no-img-element -- centralized local-asset wrapper with branded 404 fallback */

import { useState } from "react";
import { FALLBACK_IMAGE } from "@/data/mediaAssets";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Set true for above-the-fold images (hero) to load eagerly. */
  priority?: boolean;
}

/**
 * Local-asset <img> that NEVER renders a broken or empty-src image:
 * if `src` is empty, renders nothing; if an asset 404s, swaps to a
 * branded navy placeholder.
 */
export default function SafeImage({ src, alt, className, priority = false }: SafeImageProps) {
  const [state, setState] = useState<{ src: string; failed: boolean }>({
    src,
    failed: false,
  });

  if (state.src !== src) {
    setState({ src, failed: false });
  }

  const resolvedSrc = state.failed ? FALLBACK_IMAGE : state.src.trim();
  if (!resolvedSrc) return null;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      draggable={false}
      onError={() => {
        if (!state.failed) setState((prev) => ({ ...prev, failed: true }));
      }}
    />
  );
}
