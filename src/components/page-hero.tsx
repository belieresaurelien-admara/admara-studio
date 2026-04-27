import { SectionHeading } from "./section-heading";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function PageHero({ title, subtitle, className = "" }: PageHeroProps) {
  return (
    <section className={`relative min-h-[60vh] flex items-center py-24 px-6 ${className}`}>
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeading title={title} subtitle={subtitle} />
      </div>
    </section>
  );
}
