"use client";

import { useState, useSyncExternalStore } from "react";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeHoverMedia(onStoreChange: () => void) {
  const media = window.matchMedia(HOVER_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getHoverSnapshot() {
  return window.matchMedia(HOVER_QUERY).matches;
}

function getServerHoverSnapshot() {
  return false;
}

/**
 * Hover expansion on pointer devices; tap-to-toggle on touch devices —
 * so BSJ-style reveal cards stay fully usable on mobile without SSR hydration mismatches.
 */
export function useHoverOrTap() {
  const isHoverDevice = useSyncExternalStore(
    subscribeHoverMedia,
    getHoverSnapshot,
    getServerHoverSnapshot
  );
  const [expanded, setExpanded] = useState(false);

  const handlers = isHoverDevice
    ? {
        onMouseEnter: () => setExpanded(true),
        onMouseLeave: () => setExpanded(false),
      }
    : {
        onClick: () => setExpanded((value) => !value),
      };

  return { expanded, isHoverDevice, handlers };
}
