"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Share2,
  Check,
  Navigation,
} from "lucide-react";
import { ClinicLogo } from "./ClinicLogo";
import { CLINIC, NAV_LINKS, SPECIALITIES, buildWhatsAppLink } from "@/lib/clinic";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: CLINIC.name,
      text: `${CLINIC.name} — ${CLINIC.tagline}, ${CLINIC.address.full}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // User dismissed native share dialog
    }
  };

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Back to top">
              <ClinicLogo variant="light" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {CLINIC.shortIntro}
            </p>

            {/* Social / Quick-Connect Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={buildWhatsAppLink(
                  "Hello Confidential Clinic, I would like to connect with you."
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Confidential Clinic"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-mint transition-colors hover:bg-teal-primary hover:text-white"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={CLINIC.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Confidential Clinic on Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-mint transition-colors hover:bg-teal-primary hover:text-white"
              >
                <Navigation className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={CLINIC.phoneHref}
                aria-label={`Call Confidential Clinic at ${CLINIC.phoneDisplay}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-mint transition-colors hover:bg-teal-primary hover:text-white"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share clinic website link"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-3.5 font-highlight text-xs font-medium text-mint transition-colors hover:bg-teal-primary hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Share
                  </>
                )}
              </button>

              {CLINIC.social.instagram ? (
                <a
                  href={CLINIC.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white/10 px-3.5 font-highlight text-xs font-medium text-mint transition-colors hover:bg-teal-primary hover:text-white"
                >
                  Instagram
                </a>
              ) : null}

              {CLINIC.social.facebook ? (
                <a
                  href={CLINIC.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-white/10 px-3.5 font-highlight text-xs font-medium text-mint transition-colors hover:bg-teal-primary hover:text-white"
                >
                  Facebook
                </a>
              ) : null}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-mint">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#appointment"
                  className="text-sm text-white/75 transition-colors hover:text-white"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-mint">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SPECIALITIES.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildWhatsAppLink(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-mint">
              Contact Info
            </h3>
            <div className="mt-5 space-y-4 text-sm text-white/75">
              <p className="flex items-start gap-3 leading-relaxed">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-light"
                  aria-hidden="true"
                />
                <span>{CLINIC.address.full}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-teal-light"
                  aria-hidden="true"
                />
                <a
                  href={CLINIC.phoneHref}
                  className="font-medium text-white transition-colors hover:text-mint"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </p>
              <a
                href={CLINIC.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-teal-primary px-5 py-2.5 font-highlight text-xs font-semibold text-white transition-colors hover:bg-teal-light"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CLINIC.name}. All rights reserved.
          </p>
          <p>Urban Estate, Guru Teg Bahadur Nagar, Ludhiana, Punjab 141015</p>
        </div>
      </div>
    </footer>
  );
}
