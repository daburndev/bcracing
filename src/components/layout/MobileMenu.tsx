"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import type { NavItem } from "@/content/site";
import { ui } from "@/content/en/ui";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { isCurrent } from "./navCurrent";

/** Circle outline button, as the CTAs: darkened backing so it reads over video; fills white on hover. */
const CIRCLE =
  "flex size-11 items-center justify-center rounded-full border border-bc-text bg-bc-bg/40 text-bc-text backdrop-blur-sm transition-tint hover:bg-bc-text hover:text-bc-bg";

/**
 * Full-screen menu below xl. A modal <dialog> gives focus trapping, Esc to close,
 * an inert page behind it and focus return to the trigger; we add Tab wrapping and the scroll lock.
 */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const show = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    setOpen(true);
  };
  const close = () => dialogRef.current?.close();
  const onClose = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
  };
  // Wrap Tab inside the dialog; a modal <dialog> alone lets focus leave to the browser UI.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key !== "Tab") return;
    const focusables = e.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // Close after navigation (incl. back/forward) and when the viewport grows into the desktop nav.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 80rem)");
    const onChange = (e: MediaQueryListEvent) => e.matches && dialogRef.current?.close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={show}
        aria-label={ui.a11y.openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={CIRCLE}
      >
        {/* Two-line menu mark, drawn to match the 1.5px stroke icons. */}
        <svg aria-hidden width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="0" y1="1" x2="18" y2="1" />
          <line x1="0" y1="9" x2="18" y2="9" />
        </svg>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label={ui.a11y.menu}
        onClose={onClose}
        onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bc-bg p-0 text-bc-text backdrop:bg-bc-bg"
      >
        <div className="mx-auto w-full max-w-site px-gutter md:px-gutter-md lg:px-gutter-lg">
          <div className="flex h-header items-center justify-between">
            <Logo onNavigate={close} />
            <button
              type="button"
              onClick={close}
              aria-label={ui.a11y.closeMenu}
              autoFocus
              className={CIRCLE}
            >
              <X size={18} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <nav aria-label={ui.a11y.mainNav} className="pt-10">
            <ul className="border-t border-bc-line">
              {items.map((item, i) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li
                    key={item.href}
                    className="border-b border-bc-line motion-safe:animate-menu-in"
                    style={{ animationDelay: `${80 + i * 80}ms` }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current ? "page" : undefined}
                      className="flex items-center justify-between py-6 type-title"
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={cn("h-px w-6 shrink-0", current ? "bg-bc-text" : "bg-transparent")}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </dialog>
    </div>
  );
}
