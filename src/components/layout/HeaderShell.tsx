"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Below xl the header floats transparently over the hero (with a faint top fade so the
 * logo stays legible) and turns solid once the page scrolls. From xl it is always solid.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-solid={solid}
      className="group/header sticky top-0 z-40 -mb-header bg-transparent transition-colors duration-300 data-[solid=true]:bg-bc-bg xl:mb-0 xl:bg-bc-bg"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-bc-bg/75 to-transparent transition-opacity duration-300 group-data-[solid=true]/header:opacity-0 xl:hidden"
      />
      {children}
    </header>
  );
}
