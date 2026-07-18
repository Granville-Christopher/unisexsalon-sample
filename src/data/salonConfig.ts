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
  tagline: "A unisex cut studio for every length, texture, and style.",
  about:
    "UNION is a calm, appointment-led studio for women, men, and everyone in between. We focus on precise cutting, thoughtful color, and finishes that feel intentional — never overdone. One menu. Clear pricing. Time that respects your day.",
  logoSrc: "",

  // ——— Colors (refined cool studio palette) ———
  colors: {
    primary: "#3A5452",
    primaryDark: "#2A3F3D",
    secondary: "#D9E0E3",
    background: "#EFF2F4",
    foreground: "#0C1014",
    muted: "#5A646C",
  },

  // ——— Hero ———
  hero: {
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Bright modern salon wash station with soft natural light",
    ctaLabel: "Reserve an Appointment",
  },

  // ——— Services ———
  services: [
    {
      name: "Unisex Cut & Style",
      description: "Consultation, precision cut, and finish tailored to how you wear your hair.",
      price: "from $55",
    },
    {
      name: "Layers & Long Hair",
      description: "Shape, movement, and weight removal for medium to long hair.",
      price: "from $65",
    },
    {
      name: "Short Cut / Fade",
      description: "Crops, tapers, and fades with clean detail for short styles.",
      price: "from $45",
    },
    {
      name: "Color & Highlights",
      description: "Full color, balayage, gloss, or gray blend — custom for every client.",
      price: "from $95",
    },
    {
      name: "Blow-dry & Styling",
      description: "Wash, dry, and style for sleek, waves, or soft volume.",
      price: "from $40",
    },
    {
      name: "Treatment & Scalp Care",
      description: "Restorative conditioning and scalp care for healthier-looking hair.",
      price: "from $50",
    },
  ],

  // ——— Gallery ———
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85",
      alt: "Soft waves after a salon blow-dry and finish",
    },
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85",
      alt: "Stylist cutting hair in a bright unisex studio",
    },
    {
      src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=85",
      alt: "Client with a fresh curly cut and style",
    },
    {
      src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1000&q=85",
      alt: "Hair color application at the styling chair",
    },
    {
      src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
      alt: "Modern salon interior with styling chairs",
    },
    {
      src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=85",
      alt: "Stylist refining a short precision cut",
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
    whatsappMessage: "Hi UNION — I'd like to reserve an appointment.",
  },

  // ——— SEO ———
  seo: {
    title: "UNION | Unisex Hair Studio",
    description:
      "Book unisex cuts, color, and styling at UNION. A calm appointment-led studio for every length and texture — message us on WhatsApp.",
    ogImage:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85",
    siteUrl: "https://example.com",
  },

  // ——— Footer credit ———
  siteCredit: {
    enabled: true,
    businessName: "GranTech IT Solutions",
    url: "",
  },

  // ——— Nav anchors ———
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Visit", href: "#hours" },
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
