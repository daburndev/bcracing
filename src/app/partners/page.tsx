import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { partners, type Partner } from "@/content/partners";
import { ui } from "@/content/en/ui";
import { isPublishable, isVisible, show } from "@/lib/facts";
import { Container } from "@/components/ui/Container";
import { DevBadge } from "@/components/ui/DevBadge";
import { FactText } from "@/components/ui/FactText";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";

export const metadata: Metadata = pageMetadata({
  title: ui.nav.partners,
  description: "The partners behind B.C Racing, led by title partner Yangon Motorsport Complex.",
  path: "/partners",
});

function Mark({ partner, large }: { partner: Partner; large?: boolean }) {
  if (isVisible(partner.logoApproval)) {
    const logo = (
      <Image
        src={partner.logo.src}
        alt={partner.logo.alt}
        width={partner.logo.width}
        height={partner.logo.height}
        sizes={large ? "320px" : "160px"}
        className={large ? "h-24 w-auto md:h-32" : "h-12 w-auto"}
      />
    );
    return isPublishable(partner.logoApproval) ? logo : <DevBadge kind="tbc">{logo}</DevBadge>;
  }
  return <p className={large ? "type-title" : "type-label"}>{show(partner.name)}</p>;
}

export default function PartnersPage() {
  const visible = partners.filter((p) => isVisible(p.name));
  const title = visible.find((p) => p.tier === "title");
  const others = visible.filter((p) => p.tier !== "title");
  const t = ui.pages.partners;

  return (
    <>
      <PageHero eyebrow={ui.pages.eyebrow} title={ui.nav.partners} placeholder="partner activation / branded car detail" />

      {title && (
        <section className="py-20 md:py-28">
          <Container>
            <SectionHeader label={t.title} />
            <div className="grid items-center gap-10 border-y border-bc-line py-12 md:grid-cols-[auto_1fr] md:gap-16 md:py-16">
              <Mark partner={title} large />
              <div className="max-w-[60ch]">
                {isPublishable(title.logoApproval) && <p className="type-title">{show(title.name)}</p>}
                {isVisible(title.about) && (
                  <div className="mt-4 type-lead text-bc-text-muted">
                    <FactText fact={title.about} />
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>
      )}

      {others.length > 0 && (
        <section className="border-t border-bc-line py-20 md:py-28">
          <Container>
            <SectionHeader label={t.others} />
            <ul className="grid grid-cols-2 gap-px bg-bc-line md:grid-cols-4">
              {others.map((p) => (
                <li key={p.id} className="flex h-32 items-center justify-center bg-bc-bg px-6">
                  <Mark partner={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
