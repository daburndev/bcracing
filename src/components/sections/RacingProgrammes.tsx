import Image from "next/image";
import type { ProgrammeCategory } from "@/content/programme";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

/** Three editorial rows, stacked on phones, with the two drift competitions grouped together. */
export function RacingProgrammes({ categories }: { categories: ProgrammeCategory[] }) {
  return (
    <ol>
      {categories.map((programme, index) => (
        <li key={programme.id} className="border-t border-bc-line">
          <article id={programme.id} aria-labelledby={`${programme.id}-title`} className="scroll-mt-28">
            <Container className="grid gap-8 py-12 md:gap-12 md:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
              <header>
                <p className="flex items-center gap-4 type-label text-bc-text-muted">
                  <span aria-hidden className="text-bc-grey-400">{String(index + 1).padStart(2, "0")}</span>
                  <span>{programme.country}</span>
                </p>
                <h2 id={`${programme.id}-title`} className="mt-5 type-title">{programme.category}</h2>
                <p className="mt-4 max-w-[36ch] type-body text-bc-text-muted">{programme.description}</p>
              </header>

              <div className={cn("min-w-0", programme.image && "grid items-center gap-8 md:grid-cols-2")}>
                <div>
                  {programme.logo && (
                    <Image
                      src={programme.logo.src}
                      alt={programme.logo.alt}
                      width={programme.logo.width}
                      height={programme.logo.height}
                      sizes="180px"
                      className="mb-8 h-auto w-44 object-contain object-left"
                    />
                  )}
                  <ul className="divide-y divide-bc-line">
                    {programme.competitions.map((competition) => (
                      <li key={competition} className="py-5 first:pt-0 last:pb-0">
                        <h3 className="max-w-[30ch] font-body text-xl leading-snug font-medium text-bc-text md:text-2xl">
                          {competition}
                        </h3>
                      </li>
                    ))}
                  </ul>
                </div>
                {programme.image && (
                  <Image
                    src={programme.image.src}
                    alt={programme.image.alt}
                    width={programme.image.width}
                    height={programme.image.height}
                    sizes="(min-width: 64rem) 32vw, (min-width: 48rem) 45vw, 100vw"
                    className="aspect-video h-auto w-full object-cover"
                    style={{ objectPosition: programme.image.position }}
                  />
                )}
              </div>
            </Container>
          </article>
        </li>
      ))}
    </ol>
  );
}
