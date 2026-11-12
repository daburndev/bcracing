import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import type { Fact } from "@/content/types";
import { isDev } from "@/lib/env";
import { isVisible } from "@/lib/facts";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CircleArrow, CircleCta } from "@/components/ui/CircleCta";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { DevBadge } from "@/components/ui/DevBadge";
import { FactText } from "@/components/ui/FactText";
import { FactsRow } from "@/components/sections/FactsRow";
import { SpecTable } from "@/components/sections/SpecTable";
import { ResultsTable } from "@/components/sections/ResultsTable";
import { EmptyState } from "@/components/sections/EmptyState";
import { TokenSwatch } from "./TokenSwatch";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: "--bc-bg", use: "Page and header background", noContrast: true },
  { name: "--bc-bg-deep", use: "Footer", noContrast: true },
  { name: "--bc-surface", use: "Raised band (Partners strip), placeholders", noContrast: true },
  { name: "--bc-seam", use: "1–2px seams between image tiles", noContrast: true },
  { name: "--bc-line", use: "Hairline dividers" },
  { name: "--bc-grey-500", use: "Inactive indicators, disabled UI" },
  { name: "--bc-grey-400", use: "Small meta text, captions" },
  { name: "--bc-text-muted", use: "Body copy, descriptions" },
  { name: "--bc-text", use: "Headlines, nav, buttons, icons" },
  { name: "--bc-yellow", use: "Logo, footer wordmark, focus ring only" },
  { name: "--bc-yellow-deep", use: "Logo gradient only", noContrast: true },
];

const TYPE = [
  { cls: "type-display", spec: "Syncopate 700 · 34 → 64px · 0.02em", sample: "B.C Racing" },
  { cls: "type-subdisplay", spec: "Syncopate 400 · 20 → 40px · 0.02em", sample: "Myanmar's first" },
  { cls: "type-title", spec: "Syncopate 700 · 18 → 28px · 0.02em", sample: "Racing Programme" },
  { cls: "type-stat", spec: "Syncopate 700 · 28 → 40px", sample: "96" },
  {
    cls: "type-body text-bc-text-muted",
    spec: "Montserrat 500 · 14 → 15px · 1.55",
    sample: "Body copy in Montserrat, sentence case. Used for descriptions, tables and story prose; muted grey on near-black.",
  },
  { cls: "type-label", spec: "Syncopate 400 · 12px · 0.14em", sample: "Discover the team" },
  { cls: "type-label-wide", spec: "Syncopate 400 · 12 → 13px · 0.45em", sample: "Partners" },
  { cls: "type-micro", spec: "Syncopate 400 · 11px · 0.1em", sample: "Latest stories" },
];

// Demo values only — real facts live in src/content and mirror docs/context/team.md.
const DEMO_FACTS: { status: string; fact: Fact<string> }[] = [
  { status: "confirmed", fact: { status: "confirmed", value: "Confirmed example" } },
  { status: "observed", fact: { status: "observed", value: "Observed example", source: "styleguide" } },
  { status: "tbc", fact: { status: "tbc", label: "example label" } },
];

// Layout demo only — obviously fake values, never real results or specs.
const DEMO_STATS = [
  { label: "Stat A", fact: { status: "confirmed", value: "00" } as Fact<string> },
  { label: "Stat B", fact: { status: "confirmed", value: "XX" } as Fact<string> },
  { label: "Stat C", fact: { status: "observed", value: "YY", source: "styleguide" } as Fact<string> },
  { label: "Stat D", fact: { status: "tbc", label: "stat D" } as Fact<string> },
];
const DEMO_SPEC = [
  { label: "Row A", fact: { status: "confirmed", value: "Demo value" } as Fact<string> },
  { label: "Row B", fact: { status: "tbc", label: "row B" } as Fact<string> },
];
const DEMO_RESULTS = [
  { round: "R0", circuit: "Demo Circuit", date: "00 Xxx", race: "Race 1", position: "P0", classPosition: "C0" },
  { round: "R0", circuit: "Demo Circuit", date: "00 Xxx", race: "Race 2", position: "P0" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-bc-line py-16">
      <Container>
        <SectionLabel as="h2" rule className="mb-10">
          {title}
        </SectionLabel>
        {children}
      </Container>
    </section>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-sm text-bc-grey-400">{children}</p>;
}

export default function StyleguidePage() {
  if (!isDev) notFound();

  return (
    <div>
      <Container className="pt-28 pb-16 xl:pt-16">
        <p className="type-label text-bc-grey-400">B.C Racing · dev only</p>
        <h1 className="mt-4 type-display">Styleguide</h1>
      </Container>

      <Section title="Colour">
        <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
          {COLORS.map((c) => (
            <TokenSwatch key={c.name} {...c} />
          ))}
        </div>
        <div className="relative mt-8 h-40">
          <div className="absolute inset-0 bg-bc-text-muted" />
          <div className="absolute inset-0 scrim" />
          <p className="relative flex h-full items-center px-6 type-title">Text on scrim</p>
        </div>
        <Caption>--bc-scrim over a light grey stand-in for a bright photo: left darkening on every photo that carries text.</Caption>
      </Section>

      <Section title="Type">
        <div className="divide-y divide-bc-line">
          {TYPE.map((t) => (
            <div key={t.cls} className="grid gap-3 py-6 lg:grid-cols-[16rem_1fr] lg:items-baseline">
              <div>
                <p className="type-label text-bc-text">{t.cls.split(" ")[0]}</p>
                <p className="mt-1 text-sm text-bc-grey-400">{t.spec}</p>
              </div>
              <p className={`${t.cls} max-w-[60ch]`}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
          <div>
            <CircleCta href="/" label="Discover the team" />
            <Caption>Default · hover fills white</Caption>
          </div>
          <div>
            <CircleCta href="/" label="Discover the team" filled />
            <Caption>Hover state</Caption>
          </div>
          <div>
            <CircleCta href="/" label="Discover the team" className="focus-ring" />
            <Caption>Focus ring (Tab to see it live)</Caption>
          </div>
          <div>
            <CircleCta href="/" ariaLabel="Example: icon-only link" />
            <Caption>40px, no label</Caption>
          </div>
          <div>
            <CircleCta href="/" ariaLabel="Example: tile link" size="sm" />
            <Caption>32px (inside tiles)</Caption>
          </div>
        </div>
        <a href="#" className="group relative mt-10 flex h-26 max-w-md items-center justify-between overflow-hidden border border-bc-line px-6">
          <span className="type-title">Whole row is the link</span>
          <CircleArrow size="sm" />
        </a>
        <Caption>Hovering anywhere on the row fills the circle.</Caption>
      </Section>

      <Section title="Labels">
        <div className="space-y-10">
          <SectionLabel>Partners</SectionLabel>
          <SectionLabel rule>Section header</SectionLabel>
        </div>
      </Section>

      <Section title="Placeholder">
        <div className="grid gap-px lg:grid-cols-2">
          <PhotoPlaceholder description="feature tile, ~300px" className="h-75" />
          <PhotoPlaceholder description="16:9 story cover" className="aspect-video" />
        </div>
        <PhotoPlaceholder description="mobile tile row, 104px" className="mt-px h-26 max-w-sm" />
      </Section>

      <Section title="Data (demo values)">
        <FactsRow items={DEMO_STATS} />
        <div className="mt-12">
          <SpecTable rows={DEMO_SPEC} />
        </div>
        <div className="mt-12">
          <ResultsTable results={DEMO_RESULTS} />
        </div>
        <EmptyState title="Empty state title" body="One line explaining what will appear here." cta={{ label: "Example link", href: "/" }} />
      </Section>

      <Section title="Facts and badges">
        <div className="divide-y divide-bc-line">
          {DEMO_FACTS.map(({ status, fact }) => (
            <div key={status} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr_auto] sm:items-center">
              <p className="type-label text-bc-grey-400">{status}</p>
              <p className="type-body">
                <FactText fact={fact} />
              </p>
              <p className="text-sm text-bc-grey-400">
                {isVisible(fact) ? "renders in this build" : "hidden in production"}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <DevBadge kind="tbc" label="badge on its own" />
        </div>
        <Caption>Production builds render confirmed facts only; badges never ship.</Caption>
      </Section>
    </div>
  );
}
