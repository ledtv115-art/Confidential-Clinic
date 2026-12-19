"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X, CalendarCheck } from "lucide-react";
import { ClinicLogo } from "./ClinicLogo";
import { CLINIC, NAV_LINKS } from "@/lib/clinic";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-navy/8 bg-white/95 shadow-[0_6px_30px_-12px_rgba(24,53,75,0.12)] backdrop-blur-md"
            : "border-b border-transparent bg-white/88 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-primary focus-visible:ring-offset-4 rounded-xl"
            aria-label="Confidential Clinic Home"
          >
            <ClinicLogo />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 font-highlight text-[0.92rem] font-medium text-charcoal transition-colors duration-200 hover:bg-mint hover:text-teal-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-highlight text-[0.88rem] font-semibold text-navy transition-colors duration-200 hover:bg-surface hover:text-teal-primary"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-teal-primary">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="hidden xl:inline">{CLINIC.phoneDisplay}</span>
            </a>

            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-teal-primary px-5 py-2.5 font-highlight text-[0.9rem] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(8,126,131,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-[0_12px_24px_-8px_rgba(8,126,131,0.55)]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Appointment
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href={CLINIC.phoneHref}
              aria-label={`Call Confidential Clinic at ${CLINIC.phoneDisplay}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint text-teal-primary transition-colors hover:bg-teal-primary hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/10 bg-white text-navy transition-colors hover:bg-surface"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-navy/35 backdrop-blur-sm md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-[88px] rounded-3xl border border-navy/8 bg-white p-5 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-2xl px-4 py-3 font-heading text-base font-semibold text-navy transition-colors hover:bg-mint hover:text-teal-primary"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2.5 border-t border-surface pt-4">
                <a
                  href="#appointment"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-primary px-5 py-3 font-highlight text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Book an Appointment
                </a>
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 font-highlight text-sm font-semibold text-navy transition-colors hover:bg-teal-primary/15"
                >
                  <Phone className="h-4 w-4 text-teal-primary" aria-hidden="true" />
                  {CLINIC.phoneDisplay}
                </a>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
