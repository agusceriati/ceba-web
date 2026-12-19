import { site } from "@/config/site";

/**
 * Google Analytics 4 — se activa solo si hay un ID en site.integrations.gaMeasurementId.
 * Si más adelante se usa Google Tag Manager, reemplazá initAnalytics por el snippet de GTM;
 * `track` sigue funcionando porque escribe en dataLayer.
 */
export function initAnalytics() {
  const id = site.integrations.gaMeasurementId;
  if (!id || typeof window === "undefined" || window.gtag) return;

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
}

/** Evento de conversión. Ej.: track("cta_click", { location: "hero" }) */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (window.gtag) window.gtag("event", event, params);
  else if (window.dataLayer) window.dataLayer.push({ event, ...params });
}
