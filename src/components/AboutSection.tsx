"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight, HeartHandshake } from "lucide-react";
import { Reveal, SectionHeading } from "./MotionPrimitives";

const ABOUT_PILLARS = [
  "Child healthcare & family dental care under one roof",
  "Root canal, braces, implants & preventive dentistry",
  "Calm, respectful consultations tailored to every patient",
  "Conveniently located on 33 Feet Road, GTB Nagar",
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-surface shadow-clinic">
              <Image
                src="/images/about-clinic.jpg"
                alt="Clean minimalist dental consultation and treatment room at Confidential Clinic"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle floating card */}
            <div className="relative -mt-8 mx-4 flex items-center gap-4 rounded-2xl border border-navy/6 bg-white p-4 shadow-clinic sm:mx-0 sm:ml-auto sm:mr-6 sm:max-w-xs sm:-mt-12 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal-primary">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-navy">
                  Gentle Family Care
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-muted">
                  Thoughtful attention for children, adults, and seniors alike.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Content Column */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Our Clinic"
              title="Thoughtful Healthcare for Young Smiles & Entire Families"
              align="left"
            />

            <Reveal delay={0.12}>
              <p className="mt-5 text-base leading-relaxed text-slate-muted sm:text-[1.03rem]">
                <strong className="font-semibold text-navy">
                  Confidential Clinic
                </strong>{" "}
                brings together child healthcare and everyday-to-restorative
                dental care in Urban Estate, Guru Teg Bahadur Nagar, Ludhiana.
                Our focus is creating a calm, approachable clinic space where
                parents feel heard and every dental visit feels clear and
                unhurried.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-muted sm:text-[1.03rem]">
                Whether you are visiting for a child&apos;s consultation, a
                routine dental check-up, root canal care, braces, or dental
                implants, we take the time to discuss your concerns and explain
                suitable care options comfortably.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {ABOUT_PILLARS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl bg-surface/75 px-4 py-3 text-sm font-medium text-charcoal"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.28} className="mt-8">
              <a
                href="#appointment"
                className="group inline-flex items-center gap-2 font-highlight text-[0.95rem] font-semibold text-teal-primary transition-colors hover:text-navy"
              >
                Schedule a visit with us
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
