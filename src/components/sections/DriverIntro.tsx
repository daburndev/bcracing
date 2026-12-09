"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { ui } from "@/content/en/ui";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";
import { HeroVideo } from "./HeroVideo";

/** Compact cinematic banner; the driver photo and profile follow below. */
export function DriverIntro() {
  const [paused, setPaused] = useState(false);
  const t = ui.pages.drivers;

  return (
    <section
      aria-labelledby="driver-intro-title"
      className="relative isolate flex h-[clamp(24rem,55svh,30rem)] items-end overflow-hidden bg-bc-bg md:h-[clamp(28rem,55svh,36rem)]"
    >
      <div className="absolute inset-y-0 right-0 w-full md:right-[6%] md:w-[45%] md:[mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        {/* Still = LCP image, and the paused / reduced-motion state. */}
        <Image
          src="/images/drivers/intro-poster.webp"
          alt=""
          width={360}
          height={640}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 48rem) 45vw, 100vw"
          className="absolute inset-0 size-full object-cover"
        />
        <HeroVideo
          mp4="/images/drivers/intro.mp4"
          webm="/images/drivers/intro.webm"
          paused={paused}
          // 1px shorter than the still, so the video never becomes a larger LCP candidate.
          className="absolute inset-x-0 top-0 h-[calc(100%-1px)] w-full"
        />
      </div>
      {/* Full-width clip on phones: wash under the text band keeps the eyebrow >= 4.5:1 on the
          brightest frame (white balaclava); lighter at the top so the footage still reads. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-bc-bg/25 via-bc-bg/70 via-40% to-bc-bg/70 md:hidden"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 scrim-bottom" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden md:block bg-linear-to-r from-bc-bg from-35% via-bc-bg/20 via-65% to-bc-bg"
      />

      <Container className="relative pb-20 md:pb-16">
        <p className="type-label text-bc-text-muted">{ui.pages.eyebrow}</p>
        <h1 id="driver-intro-title" className="mt-4 max-w-[10ch] type-display">
          {ui.nav.drivers}
        </h1>
        <CircleCta href="#driver-profiles" label={t.meetDrivers} className="mt-6" />
      </Container>

      <div className="absolute inset-x-0 bottom-6 md:bottom-8 motion-reduce:hidden">
        <Container className="flex justify-end">
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? t.playIntro : t.pauseIntro}
            className="flex size-11 items-center justify-center rounded-full border border-bc-text/70 bg-bc-bg/60 text-bc-text transition-tint hover:bg-bc-text hover:text-bc-bg"
          >
            {paused ? <Play size={16} strokeWidth={1.5} aria-hidden /> : <Pause size={16} strokeWidth={1.5} aria-hidden />}
          </button>
        </Container>
      </div>
    </section>
  );
}
