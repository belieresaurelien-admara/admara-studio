"use client";

import { useEffect, useState } from "react";

export function useMotionSafe(): boolean {
  const [motionSafe, setMotionSafe] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotionSafe(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setMotionSafe(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return motionSafe;
}
