import Image from "next/image";
import type { Partner } from "@/content/partners";
import { ui } from "@/content/en/ui";
import { isPublishable, isVisible, show } from "@/lib/facts";
import { cn } from "@/lib/cn";
import { DevBadge } from "@/components/ui/DevBadge";

function PartnerMark({ partner }: { partner: Partner }) {
  const name = show(partner.name);
  if (isVisible(partner.logoApproval)) {
    const logo = (
      <Image
        src={partner.logo.src}
        alt={partner.logo.alt}
        width={partner.logo.width}
        height={partner.logo.height}
        sizes="120px"
        className="h-10 w-auto"
      />
    );
    return isPublishable(partner.logoApproval) ? logo : <DevBadge kind="tbc">{logo}</DevBadge>;
  }
  // Logo not cleared for display yet: name in text.
  return <span className="type-label text-center text-bc-text-muted">{name}</span>;
}

/**
 * Raised band: "PARTNERS" then confirmed partners, title partner first. Desktop: equal
 * columns with 1×36px dividers (from two partners up). Mobile: label above, logos in a row.
 */
export function PartnersStrip({ partners }: { partners: Partner[] }) {
  const list = partners.filter((p) => isVisible(p.name)).slice(0, 6);
  if (list.length === 0) return null;
  const dividers = list.length > 1;

  return (
    <section aria-labelledby="partners-label" className="bg-bc-surface">
      <div
        className="mx-auto flex max-w-site flex-col items-center gap-6 px-gutter py-9 md:grid md:h-24 md:gap-0 md:px-gutter-md md:py-0 lg:px-gutter-lg"
        style={{ gridTemplateColumns: `repeat(${list.length + 1}, minmax(0, 1fr))` }}
      >
        <h2 id="partners-label" className="-mr-[0.45em] text-center type-label-wide text-bc-text">
          {ui.home.partners}
        </h2>
        <ul className="flex items-center justify-center md:contents">
          {list.map((partner, i) => (
            <li key={partner.id} className="relative flex items-center justify-center px-6 md:h-full md:px-4">
              {dividers && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 left-0 h-9 w-px -translate-y-1/2 bg-bc-line",
                    i === 0 && "hidden md:block",
                  )}
                />
              )}
              <PartnerMark partner={partner} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
