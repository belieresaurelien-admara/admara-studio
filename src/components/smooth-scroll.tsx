"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useMotionSafe } from "@/lib/use-motion-safe";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const motionSafe = useMotionSafe();

  useEffect(() => {
    if (motionSafe) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [motionSafe]);

  return <>{children}</>;
}
