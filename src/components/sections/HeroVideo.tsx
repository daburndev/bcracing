"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Props = { mp4: string; webm: string; className?: string; paused?: boolean };

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/**
 * Decorative background loop. The still image underneath stays the LCP element:
 * sources are attached only after the page has loaded and the browser is idle, and the
 * video fades in once it is actually playing. Skipped for reduced motion, Save-Data
 * and 2G connections; if autoplay is refused (e.g. low-power mode) the still remains.
 */
export function HeroVideo({ mp4, webm, className, paused = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    const video = ref.current;
    if (!video || !video.currentSrc) return; // sources not attached yet; start() honours pausedRef
    if (paused) video.pause();
    else video.play().catch(() => {});
  }, [paused]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      conn?.saveData ||
      /(^|-)2g$/.test(conn?.effectiveType ?? "")
    ) {
      return;
    }

    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      for (const [src, type] of [
        // H.264 first: smaller and sharper than our VP9 encode for this footage.
        [mp4, "video/mp4"],
        [webm, "video/webm"],
      ]) {
        const s = document.createElement("source");
        s.src = src;
        s.type = type;
        video.appendChild(s);
      }
      video.load();
      if (!pausedRef.current) video.play().catch(() => {});
    };
    const idle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 2000 });
      else setTimeout(start, 300);
    };

    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
    };
  }, [mp4, webm]);

  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      onPlaying={() => setVisible(true)}
      className={cn(
        "pointer-events-none object-cover transition-opacity duration-800 ease-out-soft",
        visible ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
