"use client";

import { motion, AnimatePresence } from "framer-motion";
import { variants, stagger } from "@/lib/motion";
import { useMotionSafe } from "@/lib/use-motion-safe";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = "reveal",
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  const motionSafe = useMotionSafe();

  if (motionSafe) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants[variant]}
      transition={{
        duration: 0.8,
        ease: [0.83, 0, 0.17, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerAmount?: keyof typeof stagger;
}

export function ScrollStagger({
  children,
  className = "",
  staggerAmount = "default",
}: ScrollStaggerProps) {
  const motionSafe = useMotionSafe();

  if (motionSafe) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        visible: {
          transition: {
            staggerChildren: stagger[staggerAmount],
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

interface ScrollItemProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollItem({ children, className = "" }: ScrollItemProps) {
  return (
    <motion.div
      className={className}
      variants={variants.reveal}
    >
      {children}
    </motion.div>
  );
}
