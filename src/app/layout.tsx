import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import { CLINIC } from "@/lib/clinic";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dm",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#087E83",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Confidential Clinic | Child Specialist & Dental Care in Ludhiana",
  description:
    "Confidential Clinic in Urban Estate, Guru Teg Bahadur Nagar, Ludhiana offers Child Specialist care, Root Canal Treatment, Braces, Dental Implants, and General Dental Care under one roof.",
  keywords: [
    "Confidential Clinic Ludhiana",
    "Child Specialist Ludhiana",
    "Dentist in Ludhiana",
    "Root Canal Treatment Ludhiana",
    "Braces Orthodontic Care Ludhiana",
    "Dental Implants Ludhiana",
    "General Dental Care GTB Nagar",
    "Urban Estate Ludhiana Dental Clinic",
  ],
  openGraph: {
    title: "Confidential Clinic | Healthy Smiles. Happier Lives.",
    description:
      "Expert Dental Care & Child Healthcare Under One Roof in Guru Teg Bahadur Nagar, Ludhiana.",
    type: "website",
    locale: "en_IN",
    siteName: "Confidential Clinic",
    images: [
      {
        url: "/images/hero-clinic.jpg",
        width: 1600,
        height: 1067,
        alt: "Confidential Clinic modern dental care room in Ludhiana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Confidential Clinic | Child Specialist & Dental Care in Ludhiana",
    description:
      "Expert Dental Care & Child Healthcare Under One Roof in Guru Teg Bahadur Nagar, Ludhiana.",
    images: ["/images/hero-clinic.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC.name,
  description: CLINIC.shortIntro,
  telephone: CLINIC.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${CLINIC.address.line1}, ${CLINIC.address.line2}`,
    addressLocality: CLINIC.address.city,
    addressRegion: CLINIC.address.state,
    postalCode: CLINIC.address.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CLINIC.geo.lat,
    longitude: CLINIC.geo.lng,
  },
  medicalSpecialty: ["Dentistry", "Pediatric"],
  hasMap: CLINIC.googleMapsUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${dmSans.variable}`}
    >
      <body className="bg-white text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
