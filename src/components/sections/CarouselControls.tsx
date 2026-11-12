"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { ui } from "@/content/en/ui";
import { cn } from "@/lib/cn";

const AUTOPLAY_MS = 6000;

const labels = ui.home;

type Props = { className: string; count: number; children: ReactNode; cue?: ReactNode };

/**
 * Crossfading carousel around server-rendered slides. Autoplay 6s; pauses on hover
 * and focus; a pause button satisfies WCAG 2.2.2; no autoplay with reduced motion;
 * swipe on touch; inactive slides are inert.
 */
export function CarouselControls({ className, count, children, cue }: Props) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const autoplay = playing && !reduced && !hovered && !focused;
  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [autoplay, index, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.heroLabel}
      className={cn(className, "md:[--hero-controls:4rem]")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={labels.slideOf(i + 1, count)}
            aria-hidden={!active}
            inert={!active}
            data-active={active}
            className={cn(
              "group absolute inset-0 transition-opacity duration-800",
              active ? "z-10 opacity-100" : "z-0 opacity-0",
            )}
          >
            {slide}
          </div>
        );
      })}

      <div className="absolute inset-x-0 bottom-5 z-20 mx-auto flex w-full max-w-site items-center justify-center gap-1 px-gutter md:bottom-8 md:justify-start md:px-gutter-md lg:px-gutter-lg">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={labels.goToSlide(i + 1)}
            aria-current={i === index ? "true" : undefined}
            className="flex h-6 items-center px-1"
          >
            <span
              className={cn(
                "block h-0.5 w-6 transition-colors duration-300",
                i === index ? "bg-bc-text" : "bg-bc-grey-500",
              )}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? labels.pause : labels.play}
          className="ml-3 flex size-6 items-center justify-center text-bc-text"
        >
          {playing ? <Pause size={14} strokeWidth={1.5} aria-hidden /> : <Play size={14} strokeWidth={1.5} aria-hidden />}
        </button>
      </div>
      {cue}
    </section>
  );
}
