"use client";

import React from "react";
import { motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const centered = align === "center";
  const isDark = tone === "dark";

  return (
    <Reveal
      className={`${
        centered ? "mx-auto max-w-2xl text-center" : "max-w-xl text-left"
      }`}
    >
      <p
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-highlight text-xs font-semibold uppercase tracking-[0.14em] ${
          isDark
            ? "bg-white/10 text-mint"
            : "bg-mint text-teal-primary"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isDark ? "bg-teal-light" : "bg-teal-primary"
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-heading text-3xl font-bold tracking-[-0.025em] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.05rem] ${
            isDark ? "text-white/75" : "text-slate-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
