type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] opacity-70">
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-6 font-display text-4xl font-light leading-[1.06] tracking-[-0.025em] text-balance sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-6 max-w-2xl text-base leading-7 opacity-75 sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
