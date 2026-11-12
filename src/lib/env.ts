/** True in `next dev`. Unconfirmed facts, dev badges and /styleguide only exist here. */
export const isDev = process.env.NODE_ENV !== "production";

/**
 * Absolute site URL for metadata. SITE_URL once the domain is confirmed;
 * Vercel's production URL until then; localhost in dev.
 */
export const siteUrl = new URL(
  process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);
