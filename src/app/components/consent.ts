"use client";

import { useSyncExternalStore } from "react";

const key = "qurevista.consent.v1";
type Choice = "essential" | "video" | "analytics" | "all";

const measurement = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
export const gaId = /^G-[A-Z0-9]{10}$/.test(measurement) ? measurement : "";
let temporary: Choice | undefined;

function read() {
  if (temporary) return temporary;
  try {
    const value = localStorage.getItem(key);
    return value === "essential" || value === "video" || value === "analytics" || value === "all" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}

export function useConsent() {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function saveConsent(video: boolean, analytics: boolean) {
  const choice = analytics && gaId ? (video ? "all" : "analytics") : (video ? "video" : "essential");
  try {
    localStorage.setItem(key, choice);
    temporary = undefined;
  } catch {
    temporary = choice;
  }
  window.dispatchEvent(new Event(key));
}
