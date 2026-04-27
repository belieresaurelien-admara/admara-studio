"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollStagger, ScrollItem } from "./scroll-reveal";
import { pillars } from "@/lib/pillars";
import clsx from "clsx";

interface GalleryItem {
  id: string;
  pillarSlug: string;
  src: string;
}

const galleryItems: GalleryItem[] = [
  { id: "1", pillarSlug: "light", src: "/images/work/frame-01.svg" },
  { id: "2", pillarSlug: "decors", src: "/images/work/frame-02.svg" },
  { id: "3", pillarSlug: "skin", src: "/images/work/frame-03.svg" },
  { id: "4", pillarSlug: "water", src: "/images/work/frame-04.svg" },
  { id: "5", pillarSlug: "desire", src: "/images/work/frame-05.svg" },
  { id: "6", pillarSlug: "staging", src: "/images/work/frame-06.svg" },
  { id: "7", pillarSlug: "portraits", src: "/images/work/frame-07.svg" },
  { id: "8", pillarSlug: "shadows", src: "/images/work/frame-08.svg" },
  { id: "9", pillarSlug: "colors", src: "/images/work/frame-09.svg" },
];

export function MoodGallery() {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (!selectedFilter) return galleryItems;
    return galleryItems.filter((item) => item.pillarSlug === selectedFilter);
  }, [selectedFilter]);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <ScrollStagger className="flex flex-wrap gap-3">
            <motion.button
              onClick={() => setSelectedFilter(null)}
              className={clsx(
                "px-4 py-2 font-caption text-xs tracking-widest uppercase transition-colors min-h-11 rounded",
                selectedFilter === null
                  ? "bg-admara-champagne text-admara-black"
                  : "border border-admara-champagne text-admara-champagne hover:bg-admara-champagne/10"
              )}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4 },
                },
              }}
            >
              All
            </motion.button>

            {pillars.map((pillar) => (
              <ScrollItem key={pillar.slug}>
                <motion.button
                  onClick={() => setSelectedFilter(pillar.slug)}
                  className={clsx(
                    "px-4 py-2 font-caption text-xs tracking-widest uppercase transition-colors min-h-11 rounded",
                    selectedFilter === pillar.slug
                      ? "bg-admara-champagne text-admara-black"
                      : "border border-admara-champagne text-admara-champagne hover:bg-admara-champagne/10"
                  )}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.4 },
                    },
                  }}
                >
                  {pillar.title}
                </motion.button>
              </ScrollItem>
            ))}
          </ScrollStagger>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter || "all"}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                className="relative aspect-[3/4] overflow-hidden rounded-lg group cursor-pointer"
                initial={{ opacity: 0, y: 20, rotateX: 15 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                }}
                style={{ perspective: "1200px" }}
              >
                <Image
                  src={item.src}
                  alt={`Gallery item ${item.id}`}
                  width={400}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
