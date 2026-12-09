import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { drivers, driversDebut } from "@/content/drivers";
import { ui } from "@/content/en/ui";
import { isVisible } from "@/lib/facts";
import { FactText } from "@/components/ui/FactText";
import { Container } from "@/components/ui/Container";
import { DriverIntro } from "@/components/sections/DriverIntro";
import { DriverFeature } from "@/components/sections/DriverFeature";
import { EmptyState } from "@/components/sections/EmptyState";

export const metadata: Metadata = pageMetadata({
  title: ui.nav.drivers,
  description: "The drivers who represent B.C Racing on track. International debut since 2016.",
  path: "/drivers",
});

export default function DriversPage() {
  const visible = drivers.filter((d) => isVisible(d.name));
  const t = ui.pages.drivers;

  return (
    <>
      <DriverIntro />
      <section id="driver-profiles" aria-label={t.profiles} className="scroll-mt-header">
        <Container className="py-20 md:py-28">
          {isVisible(driversDebut) && (
            <p className="mb-14 type-label text-bc-text-muted md:mb-20">
              <FactText fact={driversDebut} />
            </p>
          )}
          {visible.length > 0 ? (
            <div className="space-y-24 md:space-y-32">
              {visible.map((driver) => (
                <DriverFeature key={driver.id} driver={driver} />
              ))}
            </div>
          ) : (
            <EmptyState title={t.emptyTitle} body={t.emptyBody} cta={{ label: t.emptyCta, href: "/team" }} />
          )}
        </Container>
      </section>
    </>
  );
}
