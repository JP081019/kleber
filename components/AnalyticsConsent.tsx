"use client";

import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google";
import { useEffect, useRef, useState } from "react";
import styles from "./AnalyticsConsent.module.css";

const GA_ID = "G-M3KQV63TWH";
const STORAGE_KEY = "kleber-analytics-consent-v1";
const CONSENT_LIFETIME = 180 * 24 * 60 * 60 * 1000;
const PUBLIC_PATHS = new Set(["/", "/politica-de-privacidade", "/termos-de-uso"]);
const BUTTON_LOCATIONS = new Set(["hero", "header", "contact", "attendance", "footer", "floating", "about", "other"]);
type Choice = "accepted" | "rejected";
type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
} & Record<`ga-disable-${string}`, boolean>;

function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (
      (saved?.choice === "accepted" || saved?.choice === "rejected") &&
      typeof saved.savedAt === "number" &&
      saved.savedAt <= Date.now() &&
      Date.now() - saved.savedAt < CONSENT_LIFETIME
    ) return saved.choice;
  } catch {
    // Storage can be unavailable; default to no consent.
  }
  return null;
}

function removeAnalyticsCookies() {
  const hostname = window.location.hostname;
  const parts = hostname.split(".");
  const domains = ["", ...parts.map((_, index) => parts.slice(index).join("."))];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ""}`;
    }
  }
}

function configureAnalytics(allowed: boolean) {
  const target = window as AnalyticsWindow;
  const alreadyAllowed = target[`ga-disable-${GA_ID}`] === false;
  target[`ga-disable-${GA_ID}`] = !allowed;
  if (!allowed) {
    // Disable measurement before changing consent; revocation sends no ping.
    removeAnalyticsCookies();
    return;
  }
  if (alreadyAllowed) return;
  target.dataLayer = target.dataLayer || [];
  target.gtag = target.gtag || function () {
    target.dataLayer!.push(arguments);
  };
  target.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  // Queue privacy defaults BEFORE the official component's config command.
  // Do not forward query strings, fragments, referrer paths or clinical copy.
  let referrer = "";
  try {
    referrer = document.referrer ? new URL(document.referrer).origin : "";
  } catch { /* An invalid referrer is omitted. */ }
  target.gtag("set", {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: `${window.location.origin}${PUBLIC_PATHS.has(window.location.pathname) ? window.location.pathname : "/"}`,
    page_referrer: referrer,
    page_title: "Site profissional",
    cookie_expires: CONSENT_LIFETIME / 1000,
  });
}

export default function AnalyticsConsent() {
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const settingsTitle = useRef<HTMLHeadingElement>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const [storageNotice, setStorageNotice] = useState(false);
  const preferencesButton = useRef<HTMLButtonElement>(null);
  const rejectButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const transientChoice = useRef<Choice | null>(null);
  const latestChoice = useRef<Choice | null>(null);

  useEffect(() => {
    let restored = false;
    function restoreChoice() {
      const saved = transientChoice.current || readChoice();
      if (restored && latestChoice.current === saved) return;
      configureAnalytics(saved === "accepted");
      if (restored && latestChoice.current === "accepted" && saved !== "accepted") {
        window.location.reload();
        return;
      }
      restored = true;
      latestChoice.current = saved;
      setChoice(saved);
      setSettings(false);
      setOpen(saved === null);
      setReady(true);
    }
    restoreChoice();
    function syncChoice(event: StorageEvent) {
      if (event.key === STORAGE_KEY || event.key === null) {
        configureAnalytics(false);
        // A full reload also removes an already loaded Google tag and listeners.
        window.location.reload();
      }
    }
    function checkExpiry() {
      if (document.visibilityState === "visible") restoreChoice();
    }
    function trackWhatsapp(event: MouseEvent) {
      if (event.type === "auxclick" ? event.button !== 1 : event.button !== 0) return;
      // Consent is checked at click time, including expiry and cross-tab changes.
      if (latestChoice.current !== "accepted" || (transientChoice.current || readChoice()) !== "accepted") return;
      if ((window as AnalyticsWindow)[`ga-disable-${GA_ID}`] !== false) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link) return;
      try {
        const url = new URL(link.href);
        const isWhatsapp = url.protocol === "whatsapp:" ||
          (url.protocol === "https:" && (url.hostname === "wa.me" ||
            (url.hostname === "api.whatsapp.com" && url.pathname === "/send")));
        if (!isWhatsapp) return;
        const label = link.dataset.analyticsLocation || "other";
        sendGAEvent("event", "whatsapp_click", {
          button_location: BUTTON_LOCATIONS.has(label) ? label : "other",
        });
      } catch {
        // Analytics must never block or delay the link's default navigation.
      }
    }
    window.addEventListener("storage", syncChoice);
    document.addEventListener("visibilitychange", checkExpiry);
    document.addEventListener("click", trackWhatsapp, true);
    document.addEventListener("auxclick", trackWhatsapp, true);
    const timer = window.setInterval(restoreChoice, 60_000);
    return () => {
      window.removeEventListener("storage", syncChoice);
      document.removeEventListener("visibilitychange", checkExpiry);
      document.removeEventListener("click", trackWhatsapp, true);
      document.removeEventListener("auxclick", trackWhatsapp, true);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismissOnFocus(event: FocusEvent) {
      if (event.target instanceof Node && !panel.current?.contains(event.target) && event.target !== preferencesButton.current) setOpen(false);
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && panel.current?.contains(document.activeElement)) {
        setOpen(false);
        preferencesButton.current?.focus();
      }
    }
    document.addEventListener("focusin", dismissOnFocus);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("focusin", dismissOnFocus);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  function saveChoice(next: Choice) {
    const wasCollecting = choice === "accepted";
    configureAnalytics(next === "accepted");
    latestChoice.current = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice: next, savedAt: Date.now() }));
      transientChoice.current = null;
      setStorageNotice(false);
    } catch {
      transientChoice.current = next;
      setStorageNotice(true);
    }
    setChoice(next);
    setSettings(false);
    setOpen(false);
    preferencesButton.current?.focus();
    if (wasCollecting && next === "rejected") window.location.reload();
  }

  if (!ready) return null;

  return <>
    {choice === "accepted" ? <GoogleAnalytics gaId={GA_ID} /> : null}
    <button
      ref={preferencesButton}
      type="button"
      className={styles.preferences}
      aria-expanded={open}
      aria-controls={open ? "analytics-consent" : undefined}
      onClick={() => {
        setSettings(false);
        setOpen(!open);
        if (!open) requestAnimationFrame(() => rejectButton.current?.focus());
      }}
    >Preferências de cookies</button>
    {open ? <section
      ref={panel}
      id="analytics-consent"
      className={styles.panel}
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-description"
      role="region"
    >
      <h2 id="analytics-consent-title" ref={settingsTitle} tabIndex={-1}>{settings ? "Escolher cookies" : "Ei, que tal um cookie? 🍪"}</h2>
      {settings ? <>
        <p id="analytics-consent-description">Os cookies essenciais ficam sempre ativos. Os cookies do Google Analytics são opcionais.</p>
        <ul className={styles.categories}>
          <li><strong>Essenciais</strong><span>Sempre ativos</span></li>
          <li><label><input type="checkbox" checked={analyticsEnabled} onChange={(event) => setAnalyticsEnabled(event.currentTarget.checked)} /> Permitir cookies de análise</label></li>
        </ul>
        <p>Não enviamos dados de contato nem mensagens ao Google Analytics. Sua escolha fica salva neste navegador por até 180 dias. A análise agregada da Vercel é independente e não usa cookies analíticos.</p>
        <a href="/politica-de-privacidade">Política de Privacidade</a>
        <div className={styles.actions}>
          <button type="button" onClick={() => {
            setSettings(false);
            requestAnimationFrame(() => settingsButton.current?.focus());
          }}>Voltar</button>
          <button type="button" onClick={() => saveChoice("rejected")}>Apenas os essenciais</button>
          <button type="button" onClick={() => saveChoice(analyticsEnabled ? "accepted" : "rejected")}>Salvar preferências</button>
        </div>
      </> : <>
        <p id="analytics-consent-description">Não são os de chocolate, mas ajudam bastante! Usamos cookies para fazer o site funcionar direitinho, lembrar suas preferências e entender o que você mais gosta por aqui. Você decide quais quer permitir. Saiba mais na nossa <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => saveChoice("accepted")}>Aceitar e continuar</button>
          <button ref={rejectButton} type="button" onClick={() => saveChoice("rejected")}>Apenas os essenciais</button>
          <button ref={settingsButton} type="button" onClick={() => {
            setAnalyticsEnabled(choice === "accepted");
            setSettings(true);
            requestAnimationFrame(() => settingsTitle.current?.focus());
          }}>Escolher cookies</button>
        </div>
      </>}
    </section> : null}
    {storageNotice ? <p role="status" className={styles.notice}>Não foi possível salvar sua escolha. Ela vale apenas nesta página.</p> : null}
  </>;
}
