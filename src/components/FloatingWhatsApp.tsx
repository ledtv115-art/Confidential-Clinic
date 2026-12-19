"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/clinic";

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppLink(
    "Hello Confidential Clinic, I would like to book an appointment."
  );

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Confidential Clinic on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.6 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.65)] transition-shadow hover:shadow-[0_18px_36px_-8px_rgba(37,211,102,0.78)] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <span
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35"
        style={{ animationDuration: "2.6s" }}
        aria-hidden="true"
      />
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden font-highlight text-sm font-semibold sm:inline">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
