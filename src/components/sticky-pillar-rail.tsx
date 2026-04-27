"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pillar } from "@/lib/pillars";

interface StickyPillarRailProps {
  pillars: Pillar[];
}

export function StickyPillarRail({ pillars }: StickyPillarRailProps) {
  const [activePillar, setActivePillar] = useState<number | null>(pillars[0]?.number || null);

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const pillarNumber = parseInt(entry.target.getAttribute("data-pillar") || "0");
          setActivePillar(pillarNumber);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      rootMargin: "-40% 0px -40% 0px",
    });

    const pillarElements = document.querySelectorAll("[data-pillar]");
    pillarElements.forEach((el) => observer.observe(el));

    return () => {
      pillarElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return (
    <div className="hidden xl:fixed xl:right-6 xl:top-1/2 xl:-translate-y-1/2 xl:z-40">
      <AnimatePresence mode="wait">
        {activePillar && (
          <motion.div
            key={activePillar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="text-right"
          >
            <div className="font-display text-[10rem] font-light opacity-20 -mb-4">
              {String(activePillar).padStart(2, "0")}
            </div>
            <div className="font-display text-lg font-light italic text-admara-champagne">
              {pillars.find((p) => p.number === activePillar)?.title}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
