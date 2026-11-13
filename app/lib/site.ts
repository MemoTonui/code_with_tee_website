// Single source of truth for SEO details. Keep name, address and phone
// identical to your Google Business Profile.
export const site = {
  name: "LSR",
  legalName: "LSR — Learn. Solve. Repeat.",
  tagline: "Learn. Solve. Repeat.",
  url: "https://lsr.co.ke",
  email: "info@lsr.co.ke",
  phone: "+254748098387",
  description:
    "Coding and robotics classes for kids and teens aged 6–18 in Nairobi. Hands-on software engineering and robotics programmes for learners, families and schools.",
  locale: "en_KE",
  address: {
    addressLocality: "Nairobi",
    addressRegion: "Nairobi County",
    addressCountry: "KE",
  },
  areaServed: ["Nairobi", "Kiambu", "Kenya"],
  logo: "/lsr-logo.png",
  ogImage: "/og-image.jpg",
  social: {
    youtube: "", // TODO: add your channel URL, e.g. https://www.youtube.com/@yourhandle
    instagram: "",
    tiktok: "",
  },
} as const;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
