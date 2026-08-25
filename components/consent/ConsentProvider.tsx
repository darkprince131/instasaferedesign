"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CONSENT_KEY,
  CONSENT_VERSION,
  allowAllCategories,
  defaultCategoriesFor,
  defaultDenyCategories,
  detectRegime,
  type ConsentCategories,
  type ConsentRecord,
  type ConsentRegime,
} from "./consent-config";
import { ConsentBanner } from "./ConsentBanner";
import { PreferenceCenter } from "./PreferenceCenter";
import { GatedScripts } from "./GatedScripts";
import { AttributionCapture } from "./AttributionCapture";
import "./consent.css";

type ConsentContextValue = {
  categories: ConsentCategories;
  /** "opt-in" for the EEA/UK/CH, "opt-out" elsewhere. See consent-config. */
  regime: ConsentRegime;
  /** true once the localStorage read has resolved (client-only, avoids hydration flash). */
  ready: boolean;
  /** true once a valid, current-version consent record exists. */
  hasConsented: boolean;
  bannerOpen: boolean;
  centerOpen: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  /** Close the notice without a click on a choice. Only meaningful under opt-out. */
  dismiss: () => void;
  savePreferences: (categories: ConsentCategories) => void;
  openCenter: () => void;
  closeCenter: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

function readStoredConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentRecord> | null;
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (!parsed.categories || parsed.categories.necessary !== true) return null;
    if (!parsed.timestamp) return null;
    return parsed as ConsentRecord;
  } catch {
    // Storage unavailable (private mode, blocked, corrupt JSON) — treat as no consent.
    return null;
  }
}

function writeStoredConsent(categories: ConsentCategories, implied = false) {
  if (typeof window === "undefined") return;
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    categories,
    ...(implied ? { implied: true } : null),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Best-effort only; if storage is blocked the visitor is simply re-prompted next visit.
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  /* Server render and first paint assume opt-in: the time zone is not
     readable until the client runs, and guessing the permissive regime
     would grant for half a second to a visitor who may be in Berlin. */
  const [regime, setRegime] = useState<ConsentRegime>("opt-in");
  const [categories, setCategories] = useState<ConsentCategories>(defaultDenyCategories());
  const [ready, setReady] = useState(false);
  const [hasConsented, setHasConsented] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [centerOpen, setCenterOpen] = useState(false);

  useEffect(() => {
    const detected = detectRegime();
    setRegime(detected);

    const stored = readStoredConsent();
    if (stored) {
      setCategories(stored.categories);
      setHasConsented(true);
      setBannerOpen(false);
    } else {
      /* No record yet. Under opt-out the defaults are already on and the
         notice says so; under opt-in nothing runs until a click. Either
         way hasConsented stays false, so nothing is written to storage
         and no consent update is pushed until the visitor acts — a
         dismissal must never be recorded as a refusal. */
      setCategories(defaultCategoriesFor(detected));
      setHasConsented(false);
      setBannerOpen(true);
    }
    setReady(true);
  }, []);

  const commit = useCallback((next: ConsentCategories) => {
    setCategories(next);
    setHasConsented(true);
    writeStoredConsent(next);
    setBannerOpen(false);
    setCenterOpen(false);
  }, []);

  const acceptAll = useCallback(() => commit(allowAllCategories()), [commit]);
  const rejectAll = useCallback(() => commit(defaultDenyCategories()), [commit]);
  const savePreferences = useCallback(
    (next: ConsentCategories) => commit({ ...next, necessary: true }),
    [commit]
  );
  /* Closing the notice under opt-out confirms the state the visitor has
     been browsing under all along, so it is stored — flagged `implied`,
     so an audit can tell a dismissal from a click. Under opt-in a
     dismissal grants nothing: the notice simply closes and everything
     stays denied until they choose. */
  const dismiss = useCallback(() => {
    setBannerOpen(false);
    if (regime !== "opt-out") return;
    const implied = allowAllCategories();
    setCategories(implied);
    setHasConsented(true);
    writeStoredConsent(implied, true);
  }, [regime]);

  const openCenter = useCallback(() => setCenterOpen(true), []);
  const closeCenter = useCallback(() => setCenterOpen(false), []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      categories,
      regime,
      ready,
      hasConsented,
      bannerOpen,
      centerOpen,
      acceptAll,
      rejectAll,
      dismiss,
      savePreferences,
      openCenter,
      closeCenter,
    }),
    [
      categories,
      regime,
      ready,
      hasConsented,
      bannerOpen,
      centerOpen,
      acceptAll,
      rejectAll,
      dismiss,
      savePreferences,
      openCenter,
      closeCenter,
    ]
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
      <ConsentBanner />
      <PreferenceCenter />
      <GatedScripts />
      <AttributionCapture />
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider");
  }
  return ctx;
}
