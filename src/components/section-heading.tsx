interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow text-admara-champagne mb-4">{eyebrow}</p>}
      <h2 className="font-display text-5xl md:text-7xl font-light mb-6">{title}</h2>
      {subtitle && (
        <p className="font-body text-lg text-admara-ivory/80 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
