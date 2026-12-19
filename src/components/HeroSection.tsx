"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  ShieldCheck,
  Baby,
  Sparkles,
} from "lucide-react";
import { CLINIC } from "@/lib/clinic";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-mint-soft via-white to-white pt-[96px] pb-16 sm:pt-[112px] sm:pb-20 lg:pt-[124px] lg:pb-24"
    >
      {/* Subtle calming architectural background accents */}
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[480px] w-[480px] rounded-full bg-teal-primary/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-80px] h-[340px] w-[340px] rounded-full bg-mint blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Concise Copy */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-teal-primary/15 bg-white px-4 py-1.5 shadow-sm"
            >
              <MapPin
                className="h-3.5 w-3.5 text-teal-primary"
                aria-hidden="true"
              />
              <span className="font-highlight text-xs font-semibold uppercase tracking-[0.1em] text-navy">
                GTB Nagar, Ludhiana
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="mt-6 font-heading text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl lg:text-[3.55rem]"
            >
              Healthy Smiles.{" "}
              <span className="text-teal-primary">Happier Lives.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
              className="mt-5 max-w-md font-sans text-base leading-relaxed text-slate-muted sm:text-[1.12rem]"
            >
              Expert Dental Care &amp; Child Healthcare Under One Roof.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-teal-primary px-7 py-3.5 font-highlight text-[0.95rem] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(8,126,131,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-[0_18px_32px_-12px_rgba(8,126,131,0.65)]"
              >
                <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
                Book an Appointment
              </a>
              <a
                href="#specialities"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-navy/15 bg-white px-7 py-3.5 font-highlight text-[0.95rem] font-semibold text-navy transition-all duration-200 hover:border-teal-primary/40 hover:bg-mint hover:text-teal-primary"
              >
                Explore Our Services
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Concise, factual highlight pills */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy/8 pt-6 text-sm text-charcoal"
            >
              <div className="inline-flex items-center gap-2 font-medium">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-teal-primary">
                  <Baby className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Child Specialist
              </div>
              <div className="inline-flex items-center gap-2 font-medium">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-teal-primary">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Family Dental Care
              </div>
              <div className="inline-flex items-center gap-2 font-medium">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-teal-primary">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Personalised Visits
              </div>
            </motion.div>
          </div>

          {/* Right: Visual Showcase (70% visual weight) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE_OUT }}
            className="relative lg:col-span-7"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/80 bg-surface shadow-[0_30px_70px_-24px_rgba(24,53,75,0.22)] sm:aspect-[16/11]">
              <Image
                src="/images/hero-clinic.jpg"
                alt="Bright modern dental treatment suite with teal dental chair at Confidential Clinic"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Minimal floating clinic caption inside image */}
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/30 bg-white/92 px-5 py-3.5 shadow-lg backdrop-blur-md sm:inset-x-6 sm:bottom-6">
                <div>
                  <p className="font-heading text-sm font-bold text-navy sm:text-[0.95rem]">
                    {CLINIC.name}
                  </p>
                  <p className="text-xs text-slate-muted sm:text-[0.8rem]">
                    {CLINIC.address.line1}, Ludhiana
                  </p>
                </div>
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-1.5 font-highlight text-xs font-semibold text-teal-primary transition-colors hover:bg-teal-primary hover:text-white"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Subtle decorative accent block behind image */}
            <div
              className="pointer-events-none absolute -right-4 -bottom-4 -z-10 h-36 w-36 rounded-[1.75rem] bg-mint sm:h-48 sm:w-48"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
