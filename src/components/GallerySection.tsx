"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/clinic";
import { SectionHeading } from "./MotionPrimitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dental Care Gallery"
          title="Inside Our Care Spaces & Treatments"
          description="Take a closer look at modern dental rooms, consultations, orthodontic care, implant planning, and our child-friendly approach."
        />

        {/* Editorial Bento Grid (5 unique images, zero repeats) */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {GALLERY_ITEMS.map((item, idx) => {
            const isHeroTile = idx === 0;
            const gridSpan = isHeroTile
              ? "sm:col-span-2 lg:col-span-6 lg:row-span-2"
              : "lg:col-span-3 lg:row-span-1";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE_OUT }}
                className={`group relative flex overflow-hidden rounded-[1.75rem] bg-surface text-left shadow-clinic focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-primary focus-visible:ring-offset-4 ${gridSpan} ${
                  isHeroTile
                    ? "aspect-[4/3] lg:aspect-auto lg:min-h-[470px]"
                    : "aspect-[4/3] lg:aspect-auto lg:min-h-[225px]"
                }`}
                aria-label={`View larger image: ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={
                    isHeroTile
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/82 via-navy/20 to-transparent transition-opacity duration-300 group-hover:from-navy/88"
                  aria-hidden="true"
                />

                {/* Expand badge */}
                <span
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/88 text-navy opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>

                {/* Caption */}
                <div className="relative z-10 mt-auto w-full p-5 sm:p-6">
                  <span className="inline-block rounded-full bg-teal-primary/90 px-3 py-1 font-highlight text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3
                    className={`mt-2.5 font-heading font-bold tracking-[-0.015em] text-white ${
                      isHeroTile ? "text-xl sm:text-2xl" : "text-base sm:text-[1.02rem]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  {isHeroTile ? (
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/85">
                      {item.caption}
                    </p>
                  ) : null}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-md sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition-colors hover:bg-teal-primary hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-surface">
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-teal-primary hover:text-white sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-teal-primary hover:text-white sm:right-4"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <span className="font-highlight text-xs font-semibold uppercase tracking-[0.12em] text-teal-primary">
                    {activeItem.category}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-bold text-navy sm:text-xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-muted">
                    {activeItem.caption}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 font-highlight text-xs font-semibold text-navy">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
