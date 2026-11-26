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
    "Coding and robotics for kids and teens aged 6–18 in Nairobi. Holiday bootcamps, school and organisation partnerships, and one-on-one mentorship in software engineering and robotics.",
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
