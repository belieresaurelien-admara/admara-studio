"use client";

import Image from "next/image";
import { Pillar } from "@/lib/pillars";
import { ScrollReveal } from "./scroll-reveal";
import clsx from "clsx";

interface PillarSectionProps {
  pillar: Pillar;
  reversed?: boolean;
}

const bgMap: Record<string, string> = {
  black: "bg-admara-black",
  bordeaux: "bg-admara-bordeaux",
  wine: "bg-admara-wine",
  wood: "bg-admara-wood",
  cherry: "bg-admara-cherry",
  olive: "bg-admara-olive",
};

export function PillarSection({ pillar, reversed = false }: PillarSectionProps) {
  const bgClass = bgMap[pillar.background] || "bg-admara-black";

  return (
    <section className={`relative py-20 px-6 ${bgClass}`}>
      <div className="max-w-7xl mx-auto">
        <div
          className={clsx(
            "grid grid-cols-1 md:grid-cols-2 gap-12 items-center",
            reversed && "md:[direction:rtl]"
          )}
        >
          <ScrollReveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src={pillar.image}
                alt={pillar.title}
                width={400}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="md:[direction:ltr]">
            <div>
              <div className="absolute -left-8 -top-8 text-[clamp(14rem,40vw,40rem)] font-display font-light opacity-10 pointer-events-none">
                {String(pillar.number).padStart(2, "0")}
              </div>

              <p className="eyebrow text-admara-champagne mb-4">{pillar.title}</p>

              <h3 className="font-display text-4xl md:text-5xl font-light italic mb-6">
                {pillar.catchphrase}
              </h3>

              <p className="font-body text-lg text-admara-ivory/90 mb-8 leading-relaxed">
                {pillar.body}
              </p>

              <div className="space-y-4 mb-8">
                <p className="font-caption text-xs tracking-widest uppercase text-admara-champagne">
                  Rules
                </p>
                {pillar.rules.map((rule, i) => (
                  <p
                    key={i}
                    className="font-body text-sm text-admara-ivory/80 leading-relaxed"
                  >
                    • {rule}
                  </p>
                ))}
              </div>

              <p className="font-display text-xl font-light italic text-admara-champagne">
                {pillar.closing}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
