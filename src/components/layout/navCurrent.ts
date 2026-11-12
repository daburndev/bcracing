/** A nav item is current on its own page and on anything below it (e.g. /stories/[slug]). */
export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
