import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <div className="mono-label mb-3 flex items-center gap-2 text-[11px] text-amber">
        <span className="h-px w-6 bg-amber" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-ink-dim">{description}</p>}
    </Reveal>
  );
}
