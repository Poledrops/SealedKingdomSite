type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
};

export function SectionHeading({ id, eyebrow, title, description, align = "left", as = "h2" }: SectionHeadingProps) {
  const Heading = as;
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`reveal max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Heading id={id} className="font-display text-3xl leading-tight tracking-[0.04em] text-bone sm:text-4xl lg:text-5xl">
        {title}
      </Heading>
      {description && <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">{description}</p>}
    </div>
  );
}
