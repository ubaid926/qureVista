"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gaId, saveConsent, useConsent } from "./consent";

const button = "min-h-11 cursor-pointer rounded-full bg-[#4f8ef7] px-4 py-2 text-sm font-semibold text-[#081437] transition-colors hover:bg-[#8bb3ff]";

export default function CookieSettings() {
  const choice = useConsent();
  const [manage, setManage] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [video, setVideo] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const open = (choice === null && !dismissed) || manage;

  function dismiss() {
    setDismissed(true);
    setManage(false);
  }

  function edit() {
    setVideo(choice === "video" || choice === "all");
    setAnalytics(choice === "analytics" || choice === "all");
    setManage(true);
    requestAnimationFrame(() => panel.current?.focus());
  }

  function save(value: boolean, allowAnalytics = value) {
    if (choice) trigger.current?.focus({ preventScroll: true });
    saveConsent(value, allowAnalytics);
    setManage(false);
  }

  return (
    <>
      <button ref={trigger} type="button" onClick={edit} aria-expanded={open}
        className="cursor-pointer transition-colors hover:text-[#4f8ef7]">Cookie Settings</button>
      {open && (
        <aside ref={panel} tabIndex={-1} aria-labelledby="cookie-title"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              dismiss();
              trigger.current?.focus({ preventScroll: true });
            }
          }}
          className="fixed bottom-3 left-3 z-[100] max-h-[65dvh] w-[calc(100%-1.5rem)] max-w-md overflow-auto rounded-2xl border border-white/20 bg-[#081437] p-5 text-sm leading-relaxed text-white shadow-xl sm:bottom-6 sm:left-6">
          <div className="flex items-center justify-between">
            <h2 id="cookie-title" className="text-lg font-bold">Cookie preferences</h2>
            <button type="button" aria-label="Close cookie preferences" onClick={dismiss}
              className="-my-2 -mr-2 size-10 cursor-pointer text-2xl hover:text-[#a4c3ff]">×</button>
          </div>
          <p className="mt-2 text-white/85">
            We store your choice in this browser. Optional YouTube videos can load only with your permission. YouTube may store cookies when you play a video.
            {gaId && " Optional Google Analytics cookies help us understand which pages visitors use."}
          </p>
          <div className="my-3 flex gap-4 text-[#b8d2ff] underline">
            <Link href="/privacy-policy" onClick={dismiss}>Privacy Policy</Link>
            <Link href="/cookie-policy" onClick={dismiss}>Cookie Policy</Link>
          </div>
          {manage && (
            <fieldset className="mb-4 space-y-2">
              <legend className="font-semibold">Essential storage is always on</legend>
              <label className="flex items-center gap-2">
                <input className="size-5" type="checkbox" checked={video} onChange={e => setVideo(e.target.checked)} />
                Allow YouTube videos
              </label>
              {gaId && (
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="size-5" checked={analytics} onChange={e => setAnalytics(e.target.checked)} />
                  Allow Google Analytics
                </label>
              )}
            </fieldset>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={`flex-auto ${button}`} onClick={() => save(true)}>Accept All</button>
            <button type="button" className={`flex-auto ${button}`} onClick={() => save(false)}>Reject Non-Essential</button>
          </div>
          <button type="button" className="mt-2 min-h-10 w-full cursor-pointer font-semibold underline hover:text-[#a4c3ff]"
            onClick={manage ? () => save(video, analytics) : edit}>
            {manage ? "Save Preferences" : "Manage Preferences"}
          </button>
        </aside>
      )}
    </>
  );
}
