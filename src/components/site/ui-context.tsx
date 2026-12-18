"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import PPDBModal from "./PPDBModal";
import type { PPDBPurpose } from "./PPDBModal";
import ArticleModal from "./ArticleModal";
import SmoothScrollProvider from "./SmoothScrollProvider";
import { performSiteAction } from "@/lib/actions";

interface SiteUIValue {
  /** Whether the full-screen navigation drawer is currently open. */
  drawerOpen: boolean;
  /** Open the full-screen navigation drawer. */
  openDrawer: () => void;
  /** Close the full-screen navigation drawer. */
  closeDrawer: () => void;
  /** True whenever any modal or the navigation drawer is open. */
  hasOpenOverlay: boolean;
  /** Open the PPDB / school-visit modal with a preselected purpose. */
  openPpdb: (purpose: PPDBPurpose) => void;
  /** Open the article detail modal for a news item id. */
  openArticle: (id: string) => void;
  /** Route a generic action key (scroll target / modal / WhatsApp). */
  runAction: (action: string) => void;
}

const SiteUIContext = createContext<SiteUIValue | null>(null);

export function useSiteUI(): SiteUIValue {
  const ctx = useContext(SiteUIContext);
  if (!ctx) throw new Error("useSiteUI must be used within <SiteUIProvider>");
  return ctx;
}

/**
 * Owns all global overlay state (navigation drawer, PPDB modal, article modal)
 * and the central action router, so header, drawer, hero, news, and footer all
 * speak one language.
 */
export default function SiteUIProvider({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ppdb, setPpdb] = useState<{ open: boolean; purpose: PPDBPurpose }>({
    open: false,
    purpose: "info",
  });
  const [articleId, setArticleId] = useState<string | null>(null);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const openPpdb = useCallback(
    (purpose: PPDBPurpose) => setPpdb({ open: true, purpose }),
    []
  );
  const closePpdb = useCallback(() => setPpdb((prev) => ({ ...prev, open: false })), []);
  const openArticle = useCallback((id: string) => setArticleId(id), []);
  const closeArticle = useCallback(() => setArticleId(null), []);
  const runAction = useCallback(
    (action: string) => performSiteAction(action, openPpdb),
    [openPpdb]
  );

  const hasOpenOverlay = drawerOpen || ppdb.open || articleId !== null;

  const value = useMemo(
    () => ({
      drawerOpen,
      openDrawer,
      closeDrawer,
      hasOpenOverlay,
      openPpdb,
      openArticle,
      runAction,
    }),
    [drawerOpen, openDrawer, closeDrawer, hasOpenOverlay, openPpdb, openArticle, runAction]
  );

  return (
    <SiteUIContext.Provider value={value}>
      <SmoothScrollProvider paused={hasOpenOverlay} />
      {children}
      <PPDBModal open={ppdb.open} purpose={ppdb.purpose} onClose={closePpdb} />
      <ArticleModal
        articleId={articleId}
        onClose={closeArticle}
        onCta={() => {
          closeArticle();
          openPpdb("info");
        }}
      />
    </SiteUIContext.Provider>
  );
}
