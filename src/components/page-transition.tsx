"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { durations, easings } from "@/lib/motion";
import { useMotionSafe } from "@/lib/use-motion-safe";

export function PageTransition() {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const motionSafe = useMotionSafe();

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(
      () => setIsTransitioning(false),
      durations.curtain * 1000
    );
    return () => clearTimeout(timer);
  }, [pathname]);

  if (motionSafe) return null;

  return (
    <motion.div
      key={`transition-${pathname}`}
      className="fixed inset-0 bg-admara-black pointer-events-none z-[999]"
      aria-hidden="true"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={isTransitioning ? { clipPath: "inset(0)" } : { clipPath: "inset(100% 0 0 0)" }}
      transition={{
        duration: durations.curtain,
        ease: easings.curtain,
      }}
    />
  );
}
