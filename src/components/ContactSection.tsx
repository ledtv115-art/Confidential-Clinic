"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Navigation,
  MessageCircle,
  CalendarCheck,
  ExternalLink,
} from "lucide-react";
import { CLINIC, buildWhatsAppLink } from "@/lib/clinic";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ContactSection() {
  const generalWhatsApp = buildWhatsAppLink(
    "Hello Confidential Clinic, I would like to enquire about an appointment."
  );

  return (
    <section id="contact" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Location"
          title="Visit Confidential Clinic in Ludhiana"
          description="Conveniently located on 33 Feet Road, opposite USPC Jain School, Urban Estate, Guru Teg Bahadur Nagar."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Details Card */}
          <Reveal className="flex flex-col justify-between rounded-[2rem] border border-navy/8 bg-mint-soft p-8 shadow-clinic sm:p-10 lg:col-span-5">
            <div>
              <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] text-navy">
                {CLINIC.name}
              </h3>
              <p className="mt-1 font-highlight text-sm font-medium text-teal-primary">
                {CLINIC.tagline}
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-primary shadow-sm">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-highlight text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Clinic Address
                    </p>
                    <address className="mt-1 not-italic text-[0.96rem] leading-relaxed text-navy">
                      {CLINIC.address.line1}
                      <br />
                      {CLINIC.address.line2}
                      <br />
                      {CLINIC.address.city}, {CLINIC.address.state}{" "}
                      {CLINIC.address.postalCode}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-primary shadow-sm">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-highlight text-xs font-semibold uppercase tracking-[0.12em] text-slate-muted">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={CLINIC.phoneHref}
                      className="mt-1 block font-heading text-lg font-bold text-navy transition-colors hover:text-teal-primary"
                    >
                      {CLINIC.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3">
              <a
                href="#appointment"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 font-highlight text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(8,126,131,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Appointment Enquiry
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={CLINIC.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/12 bg-white px-5 py-3 font-highlight text-sm font-semibold text-navy transition-colors hover:border-teal-primary/40 hover:bg-mint hover:text-teal-primary"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>

                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/12 bg-white px-5 py-3 font-highlight text-sm font-semibold text-navy transition-colors hover:border-teal-primary/40 hover:bg-mint hover:text-teal-primary"
                >
                  <MessageCircle className="h-4 w-4 text-teal-primary" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>

          {/* Embedded Google Maps */}
          <Reveal
            delay={0.1}
            className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[2rem] border border-navy/8 bg-surface shadow-clinic lg:col-span-7"
          >
            <iframe
              title="Confidential Clinic location on Google Maps"
              src={CLINIC.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full flex-1 border-0"
              allowFullScreen
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/8 bg-white px-5 py-3.5">
              <p className="text-xs font-medium text-slate-muted">
                Opp. USPC Jain School, GTB Nagar, Ludhiana
              </p>
              <a
                href={CLINIC.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-highlight text-xs font-semibold text-teal-primary transition-colors hover:text-navy"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
