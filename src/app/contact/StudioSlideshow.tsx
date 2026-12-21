"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import studio from "@/assets/project-enquiry-studio.webp";
import packaging from "@/assets/project-enquiry-packaging.webp";
import branding from "@/assets/project-enquiry-branding.webp";
import "./StudioSlideshow.css";

const slides = [
  { src: studio, alt: "Two designers reviewing blue geometric artwork in a design studio" },
  { src: packaging, alt: "A designer reviewing a printed packaging prototype" },
  { src: branding, alt: "A designer refining a brand mark on a pen display" },
];
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export default function StudioSlideshow() {
  const photos = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState({ index: 0 });
  const [loaded, setLoaded] = useState<number[]>([]);
  const ready = loaded.length === slides.length;

  const select = useCallback((index: number) => {
    if (!window.matchMedia(reducedMotionQuery).matches) {
      // Restart every layer from its current opacity, even during rapid selections.
      photos.current?.querySelectorAll("img").forEach((image, i) => {
        image.animate(
          [{ opacity: getComputedStyle(image).opacity }, { opacity: i === index ? 1 : 0 }],
          { duration: 1200, easing: "ease-in-out" },
        );
      });
    }
    setSelection({ index });
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(reducedMotionQuery);
    let timer: number;

    function schedule() {
      window.clearTimeout(timer);
      if (reducedMotion.matches) {
        photos.current?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      } else if (ready) {
        timer = window.setTimeout(() => {
          select((selection.index + 1) % slides.length);
        }, 5000);
      }
    }

    schedule();
    reducedMotion.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, [ready, selection, select]);

  return (
    <>
      <div ref={photos} id="studio-photos" className="studio-slideshow absolute inset-0 -z-20 isolate" data-ready={ready}>
        {slides.map(({ src, alt }, index) => (
          <Image
            key={src.src}
            src={src}
            alt={alt}
            aria-hidden={index !== selection.index}
            fill
            sizes="(min-width: 1414px) 618px, (min-width: 896px) 45vw, 92vw"
            loading="eager"
            onLoad={() => setLoaded((current) => current.includes(index) ? current : [...current, index])}
            className="object-cover"
          />
        ))}
      </div>
      <div role="group" aria-label="Studio photos" className="mt-4 flex justify-center gap-3.5 sm:mt-7">
        {slides.map(({ src }, index) => (
          <button
            key={src.src}
            type="button"
            aria-label={`Show studio photo ${index + 1} of ${slides.length}`}
            aria-controls="studio-photos"
            aria-current={index === selection.index ? "true" : undefined}
            disabled={!loaded.includes(index)}
            onClick={() => select(index)}
            className="relative h-1.5 w-10 cursor-pointer rounded-full bg-slate-400/60 after:absolute after:inset-x-0 after:-inset-y-3 focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current=true]:bg-sky-400"
          />
        ))}
      </div>
    </>
  );
}
