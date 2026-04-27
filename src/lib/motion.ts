import { Variants } from "framer-motion";

export const easings = {
  admaraSilk: [0.83, 0, 0.17, 1] as [number, number, number, number],
  veil: [0.16, 1, 0.3, 1] as [number, number, number, number],
  curtain: [0.76, 0, 0.24, 1] as [number, number, number, number],
} as const;

export const durations = {
  glance: 0.4,
  beat: 0.8,
  veil: 1.4,
  cinema: 1.8,
  curtain: 0.9,
  breathe: 2.4,
} as const;

export const springs = {
  magnetic: {
    stiffness: 150,
    damping: 15,
    mass: 0.4,
  },
  cursor: {
    stiffness: 240,
    damping: 22,
    mass: 0.4,
  },
} as const;

export const stagger = {
  tight: 0.04,
  default: 0.08,
  loose: 0.12,
} as const;

export const variants = {
  reveal: {
    hidden: {
      opacity: 0,
      y: 40,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: durations.beat,
        ease: easings.admaraSilk,
      },
    },
  } as Variants,

  reveal3D: {
    hidden: {
      opacity: 0,
      y: 40,
      filter: "blur(20px)",
      rotateX: 15,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      rotateX: 0,
      transition: {
        duration: durations.cinema,
        ease: easings.admaraSilk,
      },
    },
  } as Variants,

  veilMask: {
    hidden: {
      clipPath: "inset(100% 0 0 0)",
    },
    visible: {
      clipPath: "inset(0)",
      transition: {
        duration: durations.veil,
        ease: easings.veil,
      },
    },
  } as Variants,

  fadeInUp: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: durations.beat,
        ease: easings.admaraSilk,
      },
    },
  } as Variants,
} as const;
