type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p
          className={`text-sm font-semibold tracking-widest uppercase ${dark ? "text-gold-400" : "text-gold-700"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`mt-2 font-serif text-3xl font-bold sm:text-4xl ${dark ? "text-cream" : "text-navy-900"}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-3 text-lg ${dark ? "text-cream/85" : "text-ink/80"}`}>{description}</p>
      )}
    </div>
  );
}
