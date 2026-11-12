import Image from "next/image";
import Link from "next/link";
import { ui } from "@/content/en/ui";

/** Full-colour lockup, links home. 48px tall on mobile, 52px from xl. */
export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" aria-label={ui.a11y.home} onClick={onNavigate} className="block shrink-0">
      <Image
        src="/images/logo/lockup@2x.png"
        alt=""
        width={85}
        height={52}
        loading="eager"
        className="h-12 w-auto xl:h-13"
      />
    </Link>
  );
}
