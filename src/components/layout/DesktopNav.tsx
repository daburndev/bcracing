"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/site";
import { ui } from "@/content/en/ui";
import { cn } from "@/lib/cn";
import { isCurrent } from "./navCurrent";

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label={ui.a11y.mainNav} className="hidden xl:block">
      <ul className="flex items-center gap-12">
        {items.map((item) => {
          const current = isCurrent(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className="group relative inline-block type-label text-bc-text"
              >
                {item.label}
                {/* 1px underline 6px below the label; right inset cancels the trailing letter-spacing. */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-[calc(100%+6px)] right-[0.14em] left-0 h-px origin-left transition-[transform,background-color] duration-300 ease-out-soft",
                    current
                      ? "scale-x-100 bg-bc-text"
                      : "scale-x-0 bg-bc-grey-500 group-hover:scale-x-100",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
