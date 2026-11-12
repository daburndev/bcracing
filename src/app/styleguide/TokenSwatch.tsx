"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function readVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

type Props = {
  name: string;
  use: string;
  /** Skip the contrast line: backgrounds and logo-only colors aren't text colors. */
  noContrast?: boolean;
};

/** Reads the live token value from CSS so the token file stays the only source of hex values. */
export function TokenSwatch({ name, use, noContrast = false }: Props) {
  const value = useSyncExternalStore(subscribe, () => readVar(name), () => "");
  const bg = useSyncExternalStore(subscribe, () => readVar("--bc-bg"), () => "");
  const ratio = !noContrast && /^#[0-9a-f]{6}$/i.test(value) && bg ? contrast(value, bg) : null;

  return (
    <div className="border border-bc-line">
      <div className="h-20" style={{ background: `var(${name})` }} />
      <dl className="space-y-1 border-t border-bc-line p-4">
        <dt className="type-label text-bc-text">{name}</dt>
        <dd className="type-body text-bc-text-muted">{value || "…"}</dd>
        <dd className="text-sm text-bc-grey-400">{use}</dd>
        {ratio !== null && (
          <dd className="text-sm text-bc-grey-400">
            {ratio.toFixed(1)}:1 on --bc-bg {ratio >= 4.5 ? "· AA text" : ratio >= 3 ? "· UI/large only" : "· decorative only"}
          </dd>
        )}
      </dl>
    </div>
  );
}
