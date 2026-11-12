"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { ui } from "@/content/en/ui";
import { cn } from "@/lib/cn";

const SPEED = 30; // px per second
const RESUME_AFTER = 2500; // ms after the last touch / swipe

const t = ui.pages.timeline;

/**
 * Horizontal rail that drifts forward on its own when the track is wider than the screen
 * (marquee), looping seamlessly via an inert copy of the track. Any touch, wheel, drag or
 * focus pauses it; it resumes shortly after. Free swiping works throughout. No motion with
 * reduced motion, while off-screen or in a hidden tab; a pause button covers WCAG 2.2.2.
 */
export function TimelineRail({
  children,
  footer,
  className,
}: {
  children: ReactNode;
  /** Shown left of the pause button (e.g. the "Full timeline" link on small screens). */
  footer?: ReactNode;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(true);

  // Loop only when one copy of the track is wider than the rail.
  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track) return;
    const measure = () => setOverflowing(track.scrollWidth > rail.clientWidth + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail);
    ro.observe(track);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const animate = overflowing && !reduced && playing;

  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!animate || !rail || !track) return;

    let pos = rail.scrollLeft;
    let last = performance.now();
    let pausedUntil = 0;
    let visible = true;
    let raf = 0;

    const pause = () => {
      pausedUntil = performance.now() + RESUME_AFTER;
    };
    const holdWhile = { down: false };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const period = track.scrollWidth;
      if (visible && !holdWhile.down && !document.hidden && now > pausedUntil && period > 0) {
        // Re-sync with any manual swipe, then advance and wrap within the first copy.
        if (Math.abs(rail.scrollLeft - pos) > 2) pos = rail.scrollLeft;
        pos += (SPEED * dt) / 1000;
        if (pos >= period) pos -= period;
        rail.scrollLeft = pos;
      } else {
        pos = rail.scrollLeft >= period ? rail.scrollLeft - period : rail.scrollLeft;
        if (rail.scrollLeft >= period) rail.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const down = () => {
      holdWhile.down = true;
      pause();
    };
    const up = () => {
      holdWhile.down = false;
      pause();
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(rail);
    rail.addEventListener("pointerdown", down);
    rail.addEventListener("touchstart", down, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("touchend", up);
    rail.addEventListener("wheel", pause, { passive: true });
    rail.addEventListener("focusin", down);
    rail.addEventListener("focusout", up);
    rail.addEventListener("mouseenter", down);
    rail.addEventListener("mouseleave", up);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      rail.removeEventListener("pointerdown", down);
      rail.removeEventListener("touchstart", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("touchend", up);
      rail.removeEventListener("wheel", pause);
      rail.removeEventListener("focusin", down);
      rail.removeEventListener("focusout", up);
      rail.removeEventListener("mouseenter", down);
      rail.removeEventListener("mouseleave", up);
    };
  }, [animate]);

  return (
    <div className={className}>
      <div
        ref={railRef}
        tabIndex={0}
        aria-label={t.swipe}
        className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max lg:w-full">
          <div ref={trackRef} className="flex lg:w-full">
            {children}
          </div>
          {/* Seamless loop: a non-interactive copy follows the real track. */}
          {overflowing && !reduced && (
            <div aria-hidden inert className="flex">
              {children}
            </div>
          )}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-site items-center justify-between gap-6 px-gutter md:px-gutter-md lg:hidden">
        <div>{footer}</div>
        {overflowing && !reduced && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? t.pause : t.play}
            className={cn(
              "flex size-9 items-center justify-center rounded-full border border-bc-line text-bc-text transition-tint hover:border-bc-text",
            )}
          >
            {playing ? <Pause size={14} strokeWidth={1.5} aria-hidden /> : <Play size={14} strokeWidth={1.5} aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
