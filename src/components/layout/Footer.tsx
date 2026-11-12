import Image from "next/image";
import Link from "next/link";
import { nav, socials } from "@/content/site";
import { ui } from "@/content/en/ui";
import { isVisible } from "@/lib/facts";
import { Container } from "@/components/ui/Container";
import { DevBadge } from "@/components/ui/DevBadge";
import { SocialIcon } from "@/components/ui/SocialIcon";

/** Confirmed accounts link out; in dev, unconfirmed ones show as one badged group without links. */
function Socials() {
  const confirmed = socials.filter((s) => s.url.status === "confirmed");
  const pending = socials.filter((s) => s.url.status !== "confirmed" && isVisible(s.url));
  if (confirmed.length === 0 && pending.length === 0) return null;
  return (
    <div className="flex items-center gap-3">
      {confirmed.length > 0 && (
        <ul aria-label={ui.a11y.social} className="flex items-center gap-3">
          {confirmed.map(({ platform, name, url }) => (
            <li key={platform}>
              <a
                href={url.status === "confirmed" ? url.value : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex size-11 items-center justify-center text-bc-text transition-colors duration-200 hover:text-bc-text-muted"
              >
                <SocialIcon platform={platform} />
              </a>
            </li>
          ))}
        </ul>
      )}
      {pending.length > 0 && (
        <DevBadge kind="tbc">
          <span className="inline-flex items-center gap-3 align-middle">
            {pending.map(({ platform }) => (
              <span key={platform} className="inline-flex size-11 items-center justify-center text-bc-text">
                <SocialIcon platform={platform} />
              </span>
            ))}
          </span>
        </DevBadge>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-bc-bg-deep">
      <Container className="py-12 xl:py-8">
        <div className="flex flex-col items-center gap-10 xl:flex-row xl:justify-between xl:gap-8">
          <Link href="/" aria-label={ui.a11y.home} className="flex shrink-0 items-center gap-4">
            <Image src="/images/logo/monogram@2x.png" alt="" width={56} height={28} className="h-7 w-auto" />
            <span className="font-display text-sm font-bold tracking-[0.04em] text-bc-yellow uppercase">
              {ui.footer.wordmark}
            </span>
          </Link>
          <nav aria-label={ui.a11y.footerNav}>
            <ul className="flex flex-col items-center gap-6 md:flex-row md:flex-wrap md:justify-center md:gap-x-8 xl:flex-nowrap xl:gap-x-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="type-micro whitespace-nowrap text-bc-text transition-colors duration-200 hover:text-bc-text-muted"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Socials />
        </div>
        <p className="mt-10 text-center text-xs text-bc-grey-400 xl:mt-6 xl:text-left">
          © {process.env.BUILD_YEAR} {ui.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
