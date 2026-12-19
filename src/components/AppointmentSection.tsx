"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { CLINIC, SPECIALITIES, buildWhatsAppLink } from "@/lib/clinic";
import { Reveal, SectionHeading } from "./MotionPrimitives";

interface FormState {
  name: string;
  phone: string;
  speciality: string;
  date: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  speciality: SPECIALITIES[0].title,
  date: "",
  message: "",
};

export function AppointmentSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!dateInputRef.current) return;
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInputRef.current.min = `${yyyy}-${mm}-${dd}`;
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();

    if (!trimmedName) {
      setError("Please enter the patient name.");
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const messageLines = [
      "Hello Confidential Clinic, I would like to request an appointment.",
      "",
      `Patient Name: ${trimmedName}`,
      `Phone Number: ${trimmedPhone}`,
      `Speciality: ${form.speciality}`,
      form.date ? `Preferred Date: ${form.date}` : "Preferred Date: Flexible",
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppLink(messageLines.join("\n"));
    setLastWhatsAppUrl(whatsappUrl);
    setError(null);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="appointment"
      className="relative overflow-hidden bg-surface/80 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.25rem] border border-navy/6 bg-white shadow-[0_24px_60px_-24px_rgba(24,53,75,0.16)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Info Panel (Medical Navy) */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-navy p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-teal-primary/25 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-mint/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <SectionHeading
                  eyebrow="Appointment Booking"
                  title="Book Your Visit on WhatsApp"
                  description="Share your preferred speciality and date below. Submitting opens WhatsApp with your details ready to send."
                  align="left"
                  tone="dark"
                />

                <div className="mt-10 space-y-5 border-t border-white/12 pt-8">
                  <a
                    href={CLINIC.phoneHref}
                    className="group flex items-start gap-4 rounded-2xl bg-white/6 p-4 transition-colors hover:bg-white/12"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-primary text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-highlight text-xs font-medium uppercase tracking-[0.12em] text-mint/75">
                        Call / WhatsApp
                      </p>
                      <p className="mt-0.5 font-heading text-base font-semibold text-white group-hover:text-mint">
                        {CLINIC.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 rounded-2xl bg-white/6 p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/12 text-mint">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-highlight text-xs font-medium uppercase tracking-[0.12em] text-mint/75">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/85">
                        {CLINIC.address.full}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-10 flex items-center gap-2.5 text-xs text-white/70">
                <CalendarCheck
                  className="h-4 w-4 shrink-0 text-teal-light"
                  aria-hidden="true"
                />
                <span>
                  Please confirm exact appointment timings with the clinic on
                  call or WhatsApp.
                </span>
              </div>
            </div>

            {/* Right Interactive Form */}
            <Reveal className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block font-highlight text-sm font-semibold text-navy"
                    >
                      Patient Name <span className="text-teal-primary">*</span>
                    </label>
                    <input
                      id="patient-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter full name"
                      value={form.name}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-2xl border border-navy/12 bg-surface/60 px-4 py-3 text-[0.95rem] text-navy placeholder:text-slate-muted/65 transition-all focus:border-teal-primary focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-primary/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block font-highlight text-sm font-semibold text-navy"
                    >
                      Phone Number <span className="text-teal-primary">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-2xl border border-navy/12 bg-surface/60 px-4 py-3 text-[0.95rem] text-navy placeholder:text-slate-muted/65 transition-all focus:border-teal-primary focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-primary/15"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="speciality"
                      className="block font-highlight text-sm font-semibold text-navy"
                    >
                      Select Speciality
                    </label>
                    <select
                      id="speciality"
                      name="speciality"
                      value={form.speciality}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-2xl border border-navy/12 bg-surface/60 px-4 py-3 text-[0.95rem] text-navy transition-all focus:border-teal-primary focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-primary/15"
                    >
                      {SPECIALITIES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block font-highlight text-sm font-semibold text-navy"
                    >
                      Preferred Appointment Date
                    </label>
                    <input
                      ref={dateInputRef}
                      id="preferred-date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-2xl border border-navy/12 bg-surface/60 px-4 py-3 text-[0.95rem] text-navy transition-all focus:border-teal-primary focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-primary/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-highlight text-sm font-semibold text-navy"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Briefly describe your concern or preferred time of day..."
                    value={form.message}
                    onChange={handleChange}
                    className="mt-2 w-full resize-none rounded-2xl border border-navy/12 bg-surface/60 px-4 py-3 text-[0.95rem] text-navy placeholder:text-slate-muted/65 transition-all focus:border-teal-primary focus:bg-white focus:outline-none focus:ring-3 focus:ring-teal-primary/15"
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                  >
                    {error}
                  </p>
                ) : null}

                {lastWhatsAppUrl ? (
                  <div
                    role="status"
                    className="flex flex-col gap-3 rounded-2xl border border-teal-primary/20 bg-mint px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5 text-sm text-navy">
                      <CheckCircle2
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-primary"
                        aria-hidden="true"
                      />
                      <span>
                        Your enquiry is ready on WhatsApp. Tap below if it
                        didn&apos;t open automatically.
                      </span>
                    </div>
                    <a
                      href={lastWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-teal-primary px-4 py-2 font-highlight text-xs font-semibold text-white hover:bg-teal-dark"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Open WhatsApp
                    </a>
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-teal-primary px-8 py-3.5 font-highlight text-[0.95rem] font-semibold text-white shadow-[0_12px_26px_-10px_rgba(8,126,131,0.58)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-[0_16px_30px_-10px_rgba(8,126,131,0.65)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Enquiry via WhatsApp
                  </button>

                  <a
                    href={CLINIC.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 font-highlight text-sm font-semibold text-navy transition-colors hover:text-teal-primary"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-teal-primary"
                      aria-hidden="true"
                    />
                    Quick WhatsApp Chat
                  </a>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
