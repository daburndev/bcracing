import type { Metadata } from "next";
import { ui } from "@/content/en/ui";
import { Container } from "@/components/ui/Container";
import { CircleCta } from "@/components/ui/CircleCta";

export const metadata: Metadata = {
  title: ui.pages.notFound.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const t = ui.pages.notFound;
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-24">
      <h1 className="type-display">404</h1>
      <p className="mt-6 type-lead text-bc-text-muted">{t.body}</p>
      <div className="mt-10">
        <CircleCta href="/" label={t.cta} />
      </div>
    </Container>
  );
}
