import type { Metadata, Viewport } from "next";
import { Montserrat, Syncopate } from "next/font/google";
import { siteMeta } from "@/content/site";
import { ui } from "@/content/en/ui";
import { siteUrl } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { tokens } from "@/styles/tokens";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "@/styles/globals.css";

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-syncopate",
});

const montserrat = Montserrat({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  // Body copy sits below the fold on mobile; don't let it compete with the hero image for LCP.
  preload: false,
});

/**
 * Every route must be fully static (v1 has no request-time rendering). Build fails if a
 * route reads request data; unknown story slugs resolve before streaming, so they get a real 404.
 */
export const ensureStatic = "navigation";

export const viewport: Viewport = {
  themeColor: tokens.bg,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  ...pageMetadata({ description: siteMeta.description, path: "/" }),
  metadataBase: siteUrl,
  title: { default: siteMeta.title, template: `%s — ${siteMeta.name}` },
  applicationName: siteMeta.name,
  icons: {
    icon: [
      { url: "/images/logo/favicon.ico", sizes: "48x48" },
      { url: "/images/logo/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/logo/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/images/logo/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syncopate.variable} ${montserrat.variable}`}
      // Lets Next turn smooth scrolling off during route changes.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before paint so Reveal can hide-then-fade without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only type-label focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-bc-bg focus:px-4 focus:py-3"
        >
          {ui.a11y.skipToContent}
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
