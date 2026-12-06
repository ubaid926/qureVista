"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame: number | null = null;

    function updateProgress() {
      frame = null;
      const page = document.scrollingElement ?? document.documentElement;
      const scrollDistance = page.scrollHeight - page.clientHeight;
      const percent = scrollDistance > 0 ? (page.scrollTop / scrollDistance) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, percent)));
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateProgress);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (progress === 0) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      }}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-12 place-items-center rounded-full text-[#326bc6] transition-colors hover:text-[#4f8ef7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:right-7 sm:bottom-6 sm:size-14"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 56 56"
        fill="none"
        stroke="currentColor"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <circle
          cx="28"
          cy="28"
          r="26.5"
          pathLength="100"
          strokeDasharray={`${progress} 100`}
          transform="rotate(-90 28 28)"
        />
        <path d="M28 34V22m-5 5 5-5 5 5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
