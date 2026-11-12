import { CircleCta } from "@/components/ui/CircleCta";

type Props = { title: string; body: string; cta?: { label: string; href: string } };

/** One title line, one body line, optional circle CTA. Centred. */
export function EmptyState({ title, body, cta }: Props) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center py-16 text-center md:py-24">
      <p className="type-title">{title}</p>
      <p className="mt-4 type-body text-bc-text-muted">{body}</p>
      {cta && (
        <div className="mt-10">
          <CircleCta href={cta.href} label={cta.label} />
        </div>
      )}
    </div>
  );
}
