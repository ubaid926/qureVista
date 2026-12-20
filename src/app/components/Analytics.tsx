"use client";

import Script from "next/script";
import { useEffect } from "react";
import { gaId, useConsent } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    [flag: `ga-disable-${string}`]: boolean | undefined;
  }
}

const gtag: (...args: unknown[]) => void = function () {
  // Google tag consumes an Arguments object in the data layer.
  (window.dataLayer ??= []).push(arguments); // eslint-disable-line prefer-rest-params
};

export default function Analytics() {
  const choice = useConsent();
  const enabled = !!gaId && (choice === "analytics" || choice === "all");

  useEffect(() => {
    if (!gaId || !enabled) return;
    window[`ga-disable-${gaId}`] = false;
    gtag("js", new Date());
    gtag("config", gaId, { cookie_domain: "none", allow_google_signals: false, allow_ad_personalization_signals: false });
    return () => {
      window[`ga-disable-${gaId}`] = true;
      for (const name of ["_ga", `_ga_${gaId.slice(2)}`]) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
      }
    };
  }, [enabled]);

  return enabled ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" /> : null;
}
