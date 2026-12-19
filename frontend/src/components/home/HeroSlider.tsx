"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Slide } from "@/types/slider";
import { SlideView } from "./SlideView";

const INTERVAL_MS = 6000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const count = slides.length;
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const autoplay = count > 1 && !reducedMotion && !userPaused && !hovering && !keyboardFocus && !tabHidden;

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [autoplay, count, index]); // `index` restarts the timer after manual changes

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const controlClass =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/25";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      className="relative h-[36rem] bg-brand-900 sm:h-[38rem] lg:h-[40rem]"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setKeyboardFocus(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setKeyboardFocus(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onPointerDown={(e) => {
        touchStartX.current = e.pointerType === "touch" ? e.clientX : null;
      }}
      onPointerUp={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <h1 className="sr-only">{siteConfig.name}</h1>

      <div className="absolute inset-0" aria-live={autoplay ? "off" : "polite"}>
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
              className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${active ? "z-[1] opacity-100" : "opacity-0"}`}
            >
              <SlideView slide={slide} priority={i === 0} />
            </div>
          );
        })}
      </div>

      {count > 1 ? (
        <>
          <div className="absolute inset-y-0 left-2 z-10 hidden items-center md:flex lg:left-4">
            <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className={controlClass}>
              <ChevronLeft aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="absolute inset-y-0 right-2 z-10 hidden items-center md:flex lg:right-4">
            <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className={controlClass}>
              <ChevronRight aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-4 px-4">
            {!reducedMotion ? (
              <button
                type="button"
                aria-label={userPaused ? "Start automatic slide rotation" : "Pause automatic slide rotation"}
                onClick={() => setUserPaused((p) => !p)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                {userPaused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
              </button>
            ) : null}
            <div className="flex items-center gap-1" role="group" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <span className={`block h-2.5 rounded-full transition-all motion-reduce:transition-none ${i === index ? "w-7 bg-white" : "w-2.5 bg-white/50"}`} />
                </button>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
