"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Baby,
  Sparkles,
  ClipboardList,
  Smile,
  ArrowRight,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from "@/lib/clinic";
import { SectionHeading } from "./MotionPrimitives";

const ICON_MAP: Record<WhyChooseItem["iconName"], React.ElementType> = {
  heart: Heart,
  baby: Baby,
  sparkles: Sparkles,
  clipboard: ClipboardList,
  smile: Smile,
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative overflow-hidden bg-mint py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-teal-primary/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-white/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Why Choose Our Clinic"
            title="A Calm, Patient-First Approach to Everyday Care"
            description="Built around comfort, clear communication, and thoughtful dental and child healthcare for families across Ludhiana."
            align="left"
          />
          <a
            href="#appointment"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-navy px-6 py-3 font-highlight text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-primary"
          >
            Book a Consultation
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const isWide = idx === 4;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: EASE_OUT,
                }}
                className={`group flex flex-col justify-between rounded-[1.75rem] border border-white/80 bg-white/95 p-7 shadow-clinic transition-all duration-300 hover:-translate-y-1 hover:shadow-clinic-hover ${
                  isWide ? "sm:col-span-2 lg:col-span-2 lg:flex-row lg:items-center lg:gap-8" : ""
                }`}
              >
                <div className={isWide ? "flex flex-col sm:flex-row sm:items-center sm:gap-6" : ""}>
                  <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal-primary transition-colors duration-300 group-hover:bg-teal-primary group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className={isWide ? "mt-5 sm:mt-0" : "mt-5"}>
                    <h3 className="font-heading text-lg font-bold tracking-[-0.015em] text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-slate-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
