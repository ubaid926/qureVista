"use client";

import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { services } from "../services/catalog";
import type { VideoDetails } from "./showreelConfig";
import { useConsent } from "./consent";

type ShowreelContentProps = {
  embedUrl: string | null;
  thumbnailPath: string;
  videoTitle: string;
  details: VideoDetails | null;
};

export default function ShowreelContent({
  embedUrl,
  thumbnailPath,
  videoTitle,
  details,
}: ShowreelContentProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const consent = useConsent();
  const allowVideo = consent === "video" || consent === "all";
  const id = useId();
  const circlePathId = `${id}-circle`;

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    if (!hero || !title) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const updateTitle = () => {
      frame = null;
      if (reducedMotion.matches) {
        title.style.setProperty("--title-x", "0px");
        return;
      }
      const scrollY = window.scrollY;
      const heroTop = hero.getBoundingClientRect().top + scrollY;
      const start = Math.max(0, heroTop - window.innerHeight * 0.6);
      const progress = Math.min(1, Math.max(0, (scrollY - start) / window.innerHeight));
      const availableWidth = title.parentElement?.clientWidth ?? 0;
      const maxOffset = Math.max(0, Math.min(availableWidth - title.offsetWidth, hero.clientWidth * 0.08, 100));
      title.style.setProperty("--title-x", `${progress * maxOffset}px`);
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateTitle);
    };

    updateTitle();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  function openVideo() {
    const dialog = dialogRef.current;
    if (!embedUrl || !dialog || dialog.open) return;

    dialog.showModal();
    setIsVideoOpen(true);
  }

  function revealServiceLink(link: HTMLAnchorElement) {
    window.requestAnimationFrame(() => {
      const strip = stripRef.current;
      if (!strip || document.activeElement !== link) return;

      const viewport = strip.getBoundingClientRect();
      const bounds = link.getBoundingClientRect();
      const leftOverflow = Math.min(0, bounds.left - viewport.left - 8);
      const rightOverflow = Math.max(0, bounds.right - viewport.right + 8);
      strip.scrollLeft += leftOverflow + rightOverflow;
    });
  }

  return (
    <section id="showreel" aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <div
        ref={heroRef}
        className="relative isolate grid min-h-[390px] items-center overflow-hidden bg-black sm:min-h-[clamp(420px,38vw,600px)]"
      >
        <Image
          src={thumbnailPath}
          alt="Designers reviewing a logo design on a computer at a graphic design agency"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/70" />

        <div className="relative mx-auto grid w-full max-w-[1164px] items-center gap-4 px-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6 sm:px-8 sm:py-8 lg:gap-10">
          <div className="min-w-0 text-left text-white">
            <p className={`${antonio.className} mb-2 flex items-center gap-2.5 text-base font-bold uppercase leading-none tracking-[0.04em]`}>
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#4f8ef7]" />
              Watch Our Story
            </p>

            <p
              ref={titleRef}
              aria-hidden="true"
              className={`${antonio.className} pointer-events-none w-max select-none whitespace-nowrap text-[clamp(4.5rem,21vw,8rem)] font-bold uppercase leading-none tracking-[-0.055em] text-white/55 sm:text-[clamp(6rem,16vw,16rem)]`}
              style={{ transform: "translate3d(var(--title-x, 0px), 0, 0)" }}
            >
              Videos
            </p>

            <h2
              id={`${id}-title`}
              className={`${antonio.className} mt-2 text-[clamp(1.75rem,5vw,4.5rem)] font-bold uppercase leading-[1.06] tracking-[-0.035em]`}
            >
              See How We <span className="text-[#4f8ef7]">Design</span>
            </h2>

            <p className="mt-3 max-w-[520px] text-sm leading-[1.5] text-white/90 lg:text-base">
              Watch how Qure Vista turns ideas into powerful brand identities, from first sketch to final design. See our creative process and the results we deliver for UK businesses.
            </p>
          </div>

          <button
            ref={playRef}
            type="button"
            aria-label="Play Qure Vista brand design video"
            aria-haspopup={embedUrl ? "dialog" : undefined}
            disabled={!embedUrl}
            onClick={openVideo}
            className="group relative grid size-40 place-items-center justify-self-center rounded-full enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7] sm:size-44"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 180 180"
              className="showreel-ring pointer-events-none absolute inset-0 size-full"
            >
              <defs>
                <path
                  id={circlePathId}
                  d="M 90,90 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
                />
              </defs>
              <text
                className={`${antonio.className} fill-white`}
                fontSize="16"
                fontWeight="700"
              >
                <textPath
                  href={`#${circlePathId}`}
                  textLength="444"
                  lengthAdjust="spacing"
                >
                  Designs That Define Your Brand
                </textPath>
              </text>
            </svg>

            <span className="grid size-[4.5rem] place-items-center rounded-full border border-[#4f8ef7] bg-black/25 text-[#4f8ef7] transition-colors group-hover:bg-[#4f8ef7] group-hover:text-[#081437] sm:size-20">
              <svg aria-hidden="true" viewBox="0 0 32 32" className="ml-1 size-8 fill-current">
                <path d="M8 4.8c0-1.1 1.2-1.8 2.2-1.2l17 11.2a1.4 1.4 0 0 1 0 2.4L10.2 28.4c-1 .6-2.2-.1-2.2-1.2z" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      <div
        ref={stripRef}
        className="showreel-strip overflow-hidden bg-black text-white"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
        }}
      >
        <div className={`${antonio.className} showreel-ticker flex w-max`}>
          {[true, false].map((isClone) => (
            <ul
              key={isClone ? "clone" : "services"}
              aria-hidden={isClone || undefined}
              className="flex min-w-[100vw] shrink-0 items-center justify-around whitespace-nowrap py-4 sm:py-5"
            >
              {services.map(({ id, title }) => (
                <li
                  key={id}
                  className="flex shrink-0 items-center gap-6 pl-6 text-lg font-bold uppercase leading-none sm:gap-8 sm:pl-8 sm:text-xl"
                >
                  <Link
                    href={`/services/${id}`}
                    prefetch={false}
                    tabIndex={isClone ? -1 : undefined}
                    onFocus={isClone ? undefined : (event) => revealServiceLink(event.currentTarget)}
                    className="hover:text-[#4f8ef7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
                  >
                    {title}
                  </Link>
                  <span aria-hidden="true" className="text-[#4f8ef7]">
                    ✳
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {embedUrl && (
        <dialog
          ref={dialogRef}
          aria-label={videoTitle}
          onClose={() => {
            setIsVideoOpen(false);
            playRef.current?.focus({ preventScroll: true });
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100%-2rem),56rem,calc((100dvh-2rem)*16/9))] overflow-y-auto rounded-2xl bg-[#081437] p-0 text-white backdrop:bg-black/90"
        >
          <div className="relative aspect-video bg-black">
            <button
              type="button"
              aria-label="Close video"
              onClick={() => dialogRef.current?.close()}
              className="absolute right-3 top-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-black/75 text-xl text-white hover:bg-[#4f8ef7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7]"
            >
              ×
            </button>

            {isVideoOpen && !allowVideo && (
              <p className="grid h-full place-items-center px-8 pt-10 text-center text-sm">
                To play this video, allow YouTube videos in Cookie Settings in the footer.
              </p>
            )}
            {isVideoOpen && allowVideo && (
              <iframe
                src={embedUrl}
                title={videoTitle}
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            )}
          </div>
          {isVideoOpen && details && (
            <div className="space-y-2 px-5 py-4 sm:px-6">
              <h3 className={`${antonio.className} text-xl font-bold uppercase`}>
                {"transcript" in details ? "Video Transcript" : "Video Summary"}
              </h3>
              {"transcript" in details ? (
                <p className="whitespace-pre-line">{details.transcript}</p>
              ) : (
                <ul className="list-disc space-y-1 pl-5">
                  {details.summary.map((point) => point && <li key={point}>{point}</li>)}
                </ul>
              )}
            </div>
          )}
        </dialog>
      )}

      <style jsx>{`
        .showreel-ring {
          animation: showreel-spin 14s linear infinite;
        }

        .showreel-ticker {
          animation: showreel-ticker-right 24s linear infinite;
        }

        .showreel-strip:hover .showreel-ticker,
        .showreel-strip:focus-within .showreel-ticker {
          animation-play-state: paused;
        }

        @keyframes showreel-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes showreel-ticker-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .showreel-ring,
          .showreel-ticker {
            animation: none;
          }

          .showreel-ticker {
            width: 100%;
          }

          .showreel-ticker ul {
            width: 100%;
            min-width: 0;
            flex-wrap: wrap;
            row-gap: 0.75rem;
          }

          .showreel-ticker ul[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
