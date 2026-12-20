"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, DragEvent, KeyboardEvent, MouseEvent, PointerEvent } from "react";

const viewportClass = "overflow-clip select-none [touch-action:pan-y_pinch-zoom] cursor-grab active:cursor-grabbing data-dragging:cursor-grabbing [&_a]:cursor-[inherit] [&_button]:cursor-[inherit]";
// Each item translates relative to its own width, including fractional pixels.
const trackClass = "flex gap-[var(--card-gap,1rem)] [&>*]:[translate:calc(-1*var(--buffer)*(100%_+_var(--card-gap,1rem)))_0]";

const timing = { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
const threshold = 0.15;
const reducedMotion = "(prefers-reduced-motion: reduce)";

type Gesture = {
  id: number;
  x: number;
  y: number;
  axis?: "x" | "y";
  origin: number;
  step: number;
  width: number;
};

type Options = {
  autoplay?: number;
  visibility?: number;
  fixedVisible?: number;
  paused?: boolean;
};

function wrap(value: number, count: number) {
  return ((value % count) + count) % count;
}

function tracks(viewport: HTMLElement) {
  return Array.from(viewport.querySelectorAll<HTMLElement>("[data-carousel-track]"));
}

function measure(track: HTMLElement) {
  const first = track.children[0].getBoundingClientRect();
  const second = track.children[1].getBoundingClientRect();
  return { width: first.width, step: second.left - first.left };
}

function translate(x: number) {
  return `translate3d(${x}px, 0, 0)`;
}

// Interrupt the compositor at its current pixel position, including during autoplay.
function stop(rows: HTMLElement[]) {
  const transform = getComputedStyle(rows[0]).transform;
  const x = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m41;
  for (const row of rows) {
    row.getAnimations().forEach(animation => animation.cancel());
    row.style.transform = x ? translate(x) : "";
  }
  return x;
}

function snap(viewport: HTMLElement, from: number, heights?: number[]) {
  const instant = window.matchMedia(reducedMotion).matches;
  for (const [i, row] of tracks(viewport).entries()) {
    row.style.transform = "";
    if (!instant && Math.abs(from) > 0.01) {
      row.animate([{ transform: translate(from) }, { transform: translate(0) }], timing);
    }
    // A responsive News row can change height when a headline wraps differently.
    if (!instant && heights?.[i]) {
      const height = row.getBoundingClientRect().height;
      if (height !== heights[i]) {
        row.animate([{ height: `${heights[i]}px` }, { height: `${height}px` }], timing);
      }
    }
  }
}

export function useCardCarousel(count: number, {
  autoplay, visibility = 0, fixedVisible, paused = false,
}: Options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const pending = useRef<{ from: number; heights: number[] } | null>(null);
  const lastInteraction = useRef(0);
  const [{ position, extra }, setPosition] = useState({ position: 0, extra: 0 });
  const [visible, setVisible] = useState(fixedVisible ?? 3);
  const index = wrap(position, count);
  const buffer = count < 2 ? 0 : Math.max(2, Math.ceil(count / 2), extra);

  // Key by physical slot so wrapped cards keep their DOM nodes throughout a slide.
  function slots(size = visible, start = 0) {
    return Array.from({ length: (count > 1 ? size : count) + 2 * buffer }, (_, i) => {
      const offset = i - buffer;
      const slot = position + start + offset;
      return { slot, index: wrap(slot, count), hidden: offset < 0 || offset >= size };
    });
  }

  useLayoutEffect(() => {
    const viewport = ref.current!;
    if (fixedVisible || count < 2) return;
    const row = tracks(viewport)[0];
    const resize = new ResizeObserver(() => {
      const { step } = measure(row);
      if (step > 0) setVisible(Math.ceil((viewport.clientWidth - 0.5) / step));
    });
    resize.observe(viewport);
    resize.observe(row.children[0]);
    return () => resize.disconnect();
  }, [count, fixedVisible]);

  useLayoutEffect(() => {
    // Rebase before paint. The same cards stay at the same screen coordinates,
    // then the track glides the remaining distance to its new resting position.
    const slide = pending.current;
    pending.current = null;
    if (slide) snap(ref.current!, slide.from, slide.heights);
  }, [position]);

  const move = useCallback((delta: number) => {
    const viewport = ref.current;
    if (!viewport || gesture.current || count < 2) return;
    const rows = tracks(viewport);
    if (!rows.length) return;
    const heights = rows.map(row => row.getBoundingClientRect().height);
    const x = stop(rows);
    if (!delta) {
      snap(viewport, x);
      return;
    }
    const { step } = measure(rows[0]);
    if (!step) return;
    const from = x + delta * step;
    pending.current = { from, heights };
    if (viewport.querySelector(":focus-visible")) viewport.focus({ preventScroll: true });
    setPosition(current => ({
      position: current.position + delta,
      extra: Math.ceil(Math.abs(from) / step) + 1,
    }));
  }, [count]);

  function goTo(target: number) {
    const forward = wrap(target - index, count);
    move(forward > count / 2 ? forward - count : forward);
  }

  useLayoutEffect(() => {
    if (!autoplay || paused || count < 2) return;
    const viewport = ref.current!;
    const motion = window.matchMedia(reducedMotion);
    const hover = window.matchMedia("(hover: hover)");
    let inView = false;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= visibility;
    }, { threshold: visibility });
    observer.observe(viewport);
    const timer = window.setInterval(() => {
      if (!inView || document.hidden || motion.matches || gesture.current ||
          performance.now() - lastInteraction.current < autoplay ||
          viewport.parentElement?.matches(":has(:focus-visible)") ||
          (hover.matches && viewport.matches(":hover"))) return;
      move(1);
    }, autoplay);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [autoplay, count, paused, visibility, position, move]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || count < 2) return;
    suppressClick.current = false;
    const rows = tracks(event.currentTarget);
    if (!rows.length) return;
    gesture.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY, origin: 0,
      ...measure(rows[0]),
    };
    // Retain the original click destination until the gesture becomes a drag.
    const target = (event.target as Element).closest("a,button") ?? event.currentTarget;
    target.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const viewport = event.currentTarget;
    if (!start.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
      suppressClick.current = true;
      start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (start.axis === "x") {
        start.origin = stop(tracks(viewport));
        viewport.dataset.dragging = "true";
      }
    }
    if (start.axis !== "x") return;

    const { step } = start;
    // Follow the pointer 1:1, leaving a little travel for the snap even on long pulls.
    const distance = Math.abs(dx) / step;
    const travel = distance < 0.7 ? distance : 0.7 + 0.25 * Math.tanh((distance - 0.7) / 0.25);
    const x = start.origin + Math.sign(dx) * travel * step;
    for (const row of tracks(viewport)) row.style.transform = translate(x);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    const viewport = event.currentTarget;
    delete viewport.dataset.dragging;
    const dx = start.x - event.clientX;
    if (!start.axis && event.type === "pointerup" && Math.abs(dx) > Math.max(6, Math.abs(start.y - event.clientY))) {
      start.axis = "x";
      suppressClick.current = true;
    }
    if (start.axis !== "x") return;
    lastInteraction.current = performance.now();
    move(event.type === "pointerup" && Math.abs(dx) >= threshold * start.width ? Math.sign(dx) : 0);
  }

  const viewportProps = {
    ref,
    tabIndex: 0,
    role: "region",
    "aria-roledescription": "carousel",
    "data-index": index,
    onPointerDown: startDrag,
    onPointerMove: drag,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
    onDragStart: (event: DragEvent) => event.preventDefault(),
    onClickCapture(event: MouseEvent) {
      if (!suppressClick.current || !event.detail) return;
      event.preventDefault();
      event.stopPropagation();
    },
    onKeyDown(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    },
  };

  return {
    viewportProps, viewportClass, trackClass,
    trackProps: { "data-carousel-track": "", style: { "--buffer": buffer } as CSSProperties },
    slots, index, move, goTo,
  };
}
