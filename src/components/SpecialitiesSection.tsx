"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SPECIALITIES, buildWhatsAppLink } from "@/lib/clinic";
import { SectionHeading } from "./MotionPrimitives";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function SpecialitiesSection() {
  return (
    <section
      id="specialities"
      className="relative bg-surface/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Specialities"
          title="Child Healthcare & Dental Services Under One Roof"
          description="Explore our core areas of care. Each card connects you directly to WhatsApp to enquire or request an appointment."
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALITIES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.08,
                ease: EASE_OUT,
              }}
              className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-navy/6 bg-white shadow-clinic transition-all duration-300 hover:-translate-y-1.5 hover:shadow-clinic-hover"
            >
              {/* Image Area (~60% visual prominence) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-mint">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover ${
                    service.imagePosition ?? "object-center"
                  } transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 font-highlight text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-teal-primary shadow-sm backdrop-blur-sm">
                  {service.shortTitle}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold tracking-[-0.015em] text-navy transition-colors duration-200 group-hover:text-teal-primary">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[0.94rem] leading-relaxed text-slate-muted">
                  {service.description}
                </p>

                <div className="mt-6 pt-4 border-t border-surface">
                  <a
                    href={buildWhatsAppLink(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 font-highlight text-sm font-semibold text-teal-primary transition-all duration-200 hover:bg-teal-primary hover:text-white"
                    aria-label={`Book ${service.title} appointment on WhatsApp`}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Book Appointment</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
