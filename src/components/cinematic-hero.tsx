"use client";

import { motion } from "framer-motion";
import { durations, easings, stagger } from "@/lib/motion";
import { useMotionSafe } from "@/lib/use-motion-safe";
import { MagneticButton } from "./magnetic-button";

export function CinematicHero() {
  const motionSafe = useMotionSafe();

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger.loose,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: "110%" },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: durations.cinema,
        ease: easings.admaraSilk,
      },
    },
  };

  if (motionSafe) {
    return (
      <section className="relative min-h-screen flex items-center justify-center px-6 py-32">
        <div className="max-w-4xl text-center">
          <h1 className="font-display text-6xl md:text-8xl font-light italic leading-tight mb-8">
            Art.<br />
            Desire.<br />
            Image.
          </h1>
          <p className="font-body text-xl text-admara-ivory/80 mb-12">
            Where desire becomes art.
          </p>
          <MagneticButton className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors">
            Begin
          </MagneticButton>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 perspective">
      <div className="max-w-4xl text-center">
        <motion.h1
          className="font-display text-6xl md:text-8xl font-light italic leading-tight mb-8"
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          {["Art.", "Desire.", "Image."].map((word, i) => (
            <motion.div key={i} className="overflow-hidden h-20 md:h-32" variants={lineVariants}>
              <span>{word}</span>
            </motion.div>
          ))}
        </motion.h1>

        <motion.p
          className="font-body text-xl text-admara-ivory/80 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: durations.beat,
            ease: easings.admaraSilk,
            delay: 0.4,
          }}
        >
          Where desire becomes art.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: durations.beat,
            ease: easings.admaraSilk,
            delay: 0.6,
          }}
        >
          <MagneticButton className="bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors">
            Begin
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
