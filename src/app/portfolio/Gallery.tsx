"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { antonio } from "@/app/fonts";
import { artwork, categories } from "./artwork";
import "./gallery.css";

const all = "All Projects";
const filters = [all, ...categories.filter(name => artwork.some(item => item.category === name))];

export default function Gallery() {
  const [filter, setFilter] = useState(all);
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<React.Touch | null>(null);
  const items = filter === all ? artwork : artwork.filter(item => item.category === filter);
  const current = index === null ? null : items[index];

  function step(direction: number) {
    setIndex(i => i === null ? null : (i + direction + items.length) % items.length);
  }

  return (
    <div className="portfolio-gallery mt-6 lg:mt-8">
      <div role="group" aria-label="Filter projects" className="flex max-w-[850px] flex-wrap gap-2">
        {filters.map(name => (
          <button key={name} type="button" aria-pressed={filter === name}
            onClick={() => { setIndex(null); setFilter(name); }}
            className="min-h-11 rounded-full border border-[#8bb3ff] px-3 text-sm font-semibold transition-colors hover:bg-white/10 aria-pressed:bg-[#8bb3ff] aria-pressed:text-[#081437] sm:px-4">
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{items.length} projects shown</p>
      <ul key={filter} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {items.map(({ image, card, title, category }, i) => (
          <li key={image.src} className="min-w-0 rounded-xl border border-white/20 bg-white/5">
            <button type="button" aria-haspopup="dialog" aria-label={`Preview ${title}, ${category}`}
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}
              className={`${antonio.className} block w-full p-4 text-left font-bold uppercase sm:p-5 sm:pt-[23px]`}>
              <span className="block aspect-[464/362] w-full overflow-hidden rounded-xl">
                <Image src={card} alt={title} unoptimized loading="lazy"
                  className="block h-full w-full object-contain" />
              </span>
              <span className="mt-[19px] block text-sm tracking-wide text-[#a4c3ff]">{category}</span>
              <span className="mt-2 block text-2xl leading-tight">{title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} aria-labelledby="preview-title" className="portfolio-preview m-auto bg-transparent text-white"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchEnd={event => {
          if (!start.current) return;
          const dx = event.changedTouches[0].clientX - start.current.clientX;
          const dy = event.changedTouches[0].clientY - start.current.clientY;
          if (Math.abs(dx) > Math.max(45, Math.abs(dy))) step(dx < 0 ? 1 : -1);
          start.current = null;
        }}>
        <div className="flex items-center justify-between gap-4 pb-3">
          <h3 id="preview-title" aria-live="polite" className={`${antonio.className} text-xl font-bold uppercase`}>
            {current?.title}
          </h3>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {current && (
          <Image key={current.image.src} src={current.image} alt={current.title} unoptimized loading="eager"
            style={{ maxWidth: current.image.width }} className="mx-auto h-[65dvh] w-full object-contain" />
        )}
        <div className="flex items-center justify-center gap-5 pt-3">
          <button type="button" aria-label="Previous project" onClick={() => step(-1)}>←</button>
          <span className="tabular-nums">{(index ?? 0) + 1} / {items.length}</span>
          <button type="button" aria-label="Next project" onClick={() => step(1)}>→</button>
        </div>
      </dialog>
    </div>
  );
}

