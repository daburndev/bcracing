import Image from "next/image";
import type { Driver } from "@/content/drivers";
import { ui } from "@/content/en/ui";
import { isVisible, show } from "@/lib/facts";
import { DevBadge } from "@/components/ui/DevBadge";
import { FactText } from "@/components/ui/FactText";
import { SocialIcon } from "@/components/ui/SocialIcon";

/**
 * Cut-out portrait (bottom-aligned on a faint radial lift) + name, flag and number,
 * bio, highlights and socials. Two columns from md, portrait first on mobile.
 * Callers render it only when the driver's name is visible.
 */
export function DriverFeature({ driver }: { driver: Driver }) {
  const name = show(driver.name);
  const nationality = show(driver.nationality);
  const number = show(driver.number);
  const highlights = show(driver.highlights);
  const socials = driver.socials.filter((s) => s.url.status === "confirmed");

  return (
    <article className="grid items-end gap-10 md:grid-cols-2 md:gap-16">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden md:max-w-none">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(closest-side_at_50%_70%,var(--bc-surface),transparent)]"
        />
        <Image
          src={driver.portrait.src}
          alt={name ? `${name}` : driver.portrait.alt}
          width={driver.portrait.width}
          height={driver.portrait.height}
          sizes="(min-width: 48rem) 45vw, 100vw"
          className="absolute inset-x-0 bottom-0 mx-auto h-[95%] w-auto object-contain object-bottom"
        />
      </div>

      <div className="pb-4 md:pb-16">
        <h2 className="type-display">
          <FactText fact={driver.name} />
        </h2>
        {(nationality || number) && (
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 type-label text-bc-text-muted">
            {isVisible(driver.nationality) && nationality && (
              <span className="inline-flex items-center gap-2">
                <Image src={nationality.flag} alt="" width={18} height={12} className="h-3 w-auto" unoptimized />
                <FactText fact={driver.nationality} render={(v) => v.country} />
              </span>
            )}
            {number && <FactText fact={driver.number} render={(v) => ui.pages.drivers.number(v)} />}
          </p>
        )}
        <div className="mt-8 max-w-[60ch] type-lead text-bc-text-muted">
          <FactText fact={driver.bio} />
        </div>
        {isVisible(driver.highlights) && (
          <div className="mt-10">
            <p className="type-label text-bc-grey-400">{ui.pages.drivers.highlights}</p>
            {highlights ? (
              <ul className="mt-4 space-y-2 type-body">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : (
              <div className="mt-4">
                <FactText fact={driver.highlights} />
              </div>
            )}
          </div>
        )}
        {socials.length > 0 && (
          <ul className="mt-10 flex gap-3">
            {socials.map(({ platform, name: label, url }) => (
              <li key={platform}>
                <a
                  href={url.status === "confirmed" ? url.value : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center text-bc-text"
                >
                  <SocialIcon platform={platform} />
                </a>
              </li>
            ))}
          </ul>
        )}
        {driver.socials.length === 0 && <DevBadge kind="tbc" label="driver socials" className="mt-10" />}
      </div>
    </article>
  );
}
