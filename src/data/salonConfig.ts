/**
 * =============================================================================
 * SALON CONFIG — edit THIS file to re-skin the template for a new client
 * =============================================================================
 * Typical workflow (~10 minutes):
 *  1. Update brand name, tagline, about copy
 *  2. Swap colors (hex values below)
 *  3. Replace services + prices
 *  4. Update hours, address, map embed URL
 *  5. Set WhatsApp number + email
 *  6. Swap image URLs (Unsplash, Cloudinary, or /public paths)
 *  7. Tweak SEO title/description
 *  8. Toggle site credit on/off
 * =============================================================================
 */

export type Service = {
  name: string;
  description: string;
  /** Display string, e.g. "from $45" or "₦15,000" */
  price: string;
};

export type BusinessHours = {
  day: string;
  hours: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type SalonConfig = {
  /** Brand / salon display name */
  name: string;
  /** Short line under the brand in the hero */
  tagline: string;
  /** Longer about-section copy */
  about: string;
  /** Optional logo path under /public — leave empty to show text name only */
  logoSrc: string;

  colors: {
    /** Main brand accent (buttons, links, highlights) */
    primary: string;
    /** Darker shade for hover states */
    primaryDark: string;
    /** Soft wash behind sections / accents */
    secondary: string;
    /** Page background base */
    background: string;
    /** Main body text */
    foreground: string;
    /** Muted supporting text */
    muted: string;
  };

  hero: {
    /** Full-bleed hero image (Unsplash or local /public path) */
    image: string;
    imageAlt: string;
    /** Primary CTA label (opens WhatsApp) */
    ctaLabel: string;
  };

  services: Service[];

  gallery: GalleryImage[];

  hours: BusinessHours[];

  location: {
    addressLine1: string;
    addressLine2: string;
    /** Google Maps → Share → Embed a map → copy the iframe src URL */
    mapEmbedUrl: string;
  };

  contact: {
    email: string;
    /**
     * Digits only with country code, no + or spaces.
     * Used for https://wa.me/{whatsappNumber}
     */
    whatsappNumber: string;
    /** Optional pre-filled WhatsApp message */
    whatsappMessage: string;
  };

  seo: {
    title: string;
    description: string;
    /** Absolute URL preferred for OG images when live */
    ogImage: string;
    /** Site URL for metadataBase (update per client deploy) */
    siteUrl: string;
  };

  /**
   * Footer "Site by …" credit — turn off if the client doesn't want it,
   * or change businessName / url per your agency.
   */
  siteCredit: {
    enabled: boolean;
    businessName: string;
    url: string;
  };

  nav: {
    label: string;
    href: string;
  }[];
};

const salonConfig: SalonConfig = {
  // ——— Brand ———
  name: "UNION",
  tagline: "Unisex cuts for every head in the chair.",
  about:
    "UNION is a unisex hair studio — cuts, fades, color, and finish for women, men, and everyone in between. Same sharp standards, no gendered menu. Come as you are; leave with a cut that fits your life.",
  logoSrc: "",

  // ——— Colors (cool steel — gender-neutral, not rose/sage/bronze) ———
  colors: {
    primary: "#4A6B6C",
    primaryDark: "#365455",
    secondary: "#D2D8DC",
    background: "#E6EAED",
    foreground: "#12161A",
    muted: "#556069",
  },

  // ——— Hero ———
  hero: {
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&q=80",
    imageAlt: "Unisex salon interior with barber chairs and mirrors",
    ctaLabel: "Book Your Cut",
  },

  // ——— Services (unisex menu) ———
  services: [
    {
      name: "Signature Cut",
      description: "Consultation, precision cut, and finish — shaped for how you wear it every day.",
      price: "from $55",
    },
    {
      name: "Skin Fade & Taper",
      description: "Clean fades, tapers, and textured tops with a sharp, modern edge.",
      price: "from $45",
    },
    {
      name: "Color & Tone",
      description: "Full color, gloss, or gray blend — tailored without a gendered price list.",
      price: "from $95",
    },
    {
      name: "Beard & Line-up",
      description: "Beard shape, hot towel finish, and crisp line-ups that match your cut.",
      price: "from $30",
    },
    {
      name: "Wash & Finish",
      description: "Clean wash, dry, and style — ready for work, weekend, or a night out.",
      price: "from $40",
    },
    {
      name: "Scalp Care",
      description: "Deep condition and scalp treatment for healthier-looking hair, any texture.",
      price: "from $50",
    },
  ],

  // ——— Gallery (mixed clientele + studio) ———
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80",
      alt: "Barber giving a precise men's haircut",
    },
    {
      src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
      alt: "Fresh styled waves after a salon finish",
    },
    {
      src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
      alt: "Close-up of clippers and a clean fade",
    },
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      alt: "Stylist cutting hair in a bright studio",
    },
    {
      src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
      alt: "Classic barber shop chairs and mirrors",
    },
    {
      src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
      alt: "Client with a fresh curly cut",
    },
  ],

  // ——— Hours ———
  hours: [
    { day: "Monday", hours: "10:00 AM – 7:00 PM" },
    { day: "Tuesday", hours: "10:00 AM – 7:00 PM" },
    { day: "Wednesday", hours: "10:00 AM – 7:00 PM" },
    { day: "Thursday", hours: "10:00 AM – 8:00 PM" },
    { day: "Friday", hours: "10:00 AM – 8:00 PM" },
    { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],

  // ——— Location ———
  location: {
    addressLine1: "214 Mercer Street",
    addressLine2: "Floor 2, Your City, ST 00000",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648715453!2d-73.98823492346386!3d40.75889597138558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
  },

  // ——— Contact ———
  contact: {
    email: "christophergranville2@gmail.com",
    whatsappNumber: "2349133871053",
    whatsappMessage: "Hi! I'd like to book a unisex cut at UNION.",
  },

  // ——— SEO ———
  seo: {
    title: "UNION | Unisex Hair Salon",
    description:
      "Unisex cuts, fades, color, and beard work at UNION. One studio for everyone — book on WhatsApp.",
    ogImage:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80",
    siteUrl: "https://example.com",
  },

  // ——— Footer credit ———
  siteCredit: {
    enabled: true,
    businessName: "Your Business Name",
    url: "",
  },

  // ——— Nav anchors ———
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Hours", href: "#hours" },
    { label: "Contact", href: "#contact" },
  ],
};

export default salonConfig;

/** Helper: WhatsApp click-to-chat URL with optional prefilled message */
export function getWhatsAppUrl(
  number = salonConfig.contact.whatsappNumber,
  message = salonConfig.contact.whatsappMessage,
) {
  const base = `https://wa.me/${number}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
