// Conversion tracking integration point.
// Add your GTM container ID as VITE_GTM_ID to activate. No tracking IDs are hardcoded.

const gtmId = import.meta.env.VITE_GTM_ID;

export function initAnalytics() {
  if (!gtmId || typeof document === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}

export function track(event, params = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });

  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
