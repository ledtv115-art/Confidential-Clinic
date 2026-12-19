export const CLINIC = {
  name: "Confidential Clinic",
  tagline: "Child Specialist & Dental Care Clinic",
  shortIntro:
    "Comprehensive child healthcare and thoughtful dental care under one roof in Guru Teg Bahadur Nagar, Ludhiana.",
  address: {
    line1: "33 Feet Road, Opp. USPC Jain School",
    line2: "Urban Estate, Guru Teg Bahadur Nagar",
    city: "Ludhiana",
    state: "Punjab",
    postalCode: "141015",
    full: "33 Feet Road, Opp. USPC Jain School, Urban Estate, Guru Teg Bahadur Nagar, Ludhiana, Punjab 141015",
  },
  phoneDisplay: "+91 86995 46959",
  phoneHref: "tel:+918699546959",
  whatsappNumber: "918699546959",
  whatsappBaseUrl: "https://wa.me/918699546959",
  geo: {
    lat: 30.8978616,
    lng: 75.9174404,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/Confidental+Clinic+-+Child+Specialist+%2F+Root+Canal+Specialist%2F+Braces%2F+Implant%2F+Best+Dentist+in+Ludhiana/@30.8978616,75.9174404,17z",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=30.8978616,75.9174404",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=30.8978616,75.9174404&z=16&output=embed",
  /**
   * Add official Instagram or Facebook profile URLs here when available.
   */
  social: {
    instagram: "",
    facebook: "",
  },
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${CLINIC.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export interface SpecialityItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  whatsappMessage: string;
}

export const SPECIALITIES: SpecialityItem[] = [
  {
    id: "child-specialist",
    title: "Child Specialist",
    shortTitle: "Child Care",
    description:
      "Gentle, attentive healthcare for infants, children, and growing teens in a calm, welcoming environment.",
    image: "/images/service-child.jpg",
    imageAlt: "Caregiver smiling warmly with a young child during a gentle visit",
    imagePosition: "object-[50%_20%]",
    whatsappMessage:
      "Hello Confidential Clinic, I would like to book a Child Specialist appointment.",
  },
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment",
    shortTitle: "Root Canal",
    description:
      "Careful endodontic evaluation and tooth-saving treatment aimed at relieving discomfort and preserving natural teeth.",
    image: "/images/service-rct.jpg",
    imageAlt: "Dental specialist reviewing detailed 3D tooth root imaging",
    imagePosition: "object-center",
    whatsappMessage:
      "Hello Confidential Clinic, I would like to enquire about a Root Canal Treatment appointment.",
  },
  {
    id: "braces-orthodontic-care",
    title: "Braces & Orthodontic Care",
    shortTitle: "Braces & Aligners",
    description:
      "Personalised alignment options including braces and orthodontic care for children, teenagers, and adults.",
    image: "/images/service-braces.jpg",
    imageAlt: "Smiling patient holding a clear orthodontic aligner tray",
    imagePosition: "object-[50%_18%]",
    whatsappMessage:
      "Hello Confidential Clinic, I would like to book a consultation for Braces & Orthodontic Care.",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    shortTitle: "Dental Implants",
    description:
      "Structured tooth replacement consultations designed to restore comfortable chewing, stability, and natural aesthetics.",
    image: "/images/service-implants.jpg",
    imageAlt: "Anatomical model demonstrating a dental implant and ceramic crown",
    imagePosition: "object-center",
    whatsappMessage:
      "Hello Confidential Clinic, I would like to enquire about Dental Implants.",
  },
  {
    id: "general-dental-care",
    title: "General Dental Care",
    shortTitle: "General Dentistry",
    description:
      "Routine check-ups, cleanings, fillings, and preventive oral guidance to help maintain lasting dental health.",
    image: "/images/service-general.jpg",
    imageAlt: "Clean dental examination mirror in a bright modern treatment room",
    imagePosition: "object-center",
    whatsappMessage:
      "Hello Confidential Clinic, I would like to book a General Dental Care appointment.",
  },
  {
    id: "smile-dental-consultation",
    title: "Smile & Dental Consultation",
    shortTitle: "Smile Consultation",
    description:
      "Clear, unhurried consultations where your concerns are listened to and tailored treatment options are explained.",
    image: "/images/service-consultation.jpg",
    imageAlt: "Dentist discussing a dental scan with a patient during consultation",
    imagePosition: "object-[50%_20%]",
    whatsappMessage:
      "Hello Confidential Clinic, I would like to schedule a Smile & Dental Consultation.",
  },
];

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: "heart" | "baby" | "sparkles" | "clipboard" | "smile";
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "patient-focused",
    title: "Patient-Focused Care",
    description:
      "Every visit is paced around your comfort, with clear explanations before any step is taken.",
    iconName: "heart",
  },
  {
    id: "child-friendly",
    title: "Child-Friendly Environment",
    description:
      "A calm, reassuring setting thoughtfully suited to help young patients and parents feel at ease.",
    iconName: "baby",
  },
  {
    id: "modern-options",
    title: "Modern Dental Treatment Options",
    description:
      "A thoughtful range of preventive, restorative, orthodontic, and replacement care tailored to individual needs.",
    iconName: "sparkles",
  },
  {
    id: "personalised-consultations",
    title: "Personalised Consultations",
    description:
      "Focused discussions to understand your goals, review findings, and map out practical care plans.",
    iconName: "clipboard",
  },
  {
    id: "oral-health-focus",
    title: "Focus on Oral Health & Healthy Smiles",
    description:
      "Preventive guidance and everyday care habits aimed at supporting strong teeth and healthy smiles for families.",
    iconName: "smile",
  },
];

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "treatment-rooms",
    category: "Clinic Space",
    title: "Modern Dental Treatment Rooms",
    caption:
      "Bright, clean, and thoughtfully arranged rooms designed for calm, comfortable visits.",
    image: "/images/gallery-treatment-room.jpg",
    imageAlt: "Bright sunlit modern dental treatment room with dental chair",
    featured: true,
  },
  {
    id: "dental-consultation",
    category: "Consultations",
    title: "Dental Consultation",
    caption:
      "Clear, unhurried conversations covering your child's health and family dental questions.",
    image: "/images/gallery-consultation.jpg",
    imageAlt: "Medical stethoscope beside a laptop in a clean consultation space",
  },
  {
    id: "orthodontic-care",
    category: "Orthodontics",
    title: "Braces & Orthodontic Care",
    caption:
      "Alignment care options planned around everyday comfort and healthy tooth positioning.",
    image: "/images/gallery-orthodontics.jpg",
    imageAlt: "Close-up of a clear orthodontic aligner being gently fitted",
  },
  {
    id: "implant-treatment",
    category: "Restorative Care",
    title: "Dental Implant Treatment",
    caption:
      "Careful imaging review and structured planning for restorative and implant consultations.",
    image: "/images/gallery-implant-care.jpg",
    imageAlt: "Clinician reviewing digital 3D dental imaging on a tablet",
  },
  {
    id: "child-friendly-env",
    category: "Paediatric Care",
    title: "Child-Friendly Healthcare Environment",
    caption:
      "Warm, gentle care created to make young visitors feel relaxed and confident.",
    image: "/images/gallery-kids-corner.jpg",
    imageAlt: "Smiling child during a gentle dental check-up with teal background",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Specialities", href: "#specialities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;
