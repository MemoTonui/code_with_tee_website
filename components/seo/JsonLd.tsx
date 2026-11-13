import { site, absoluteUrl } from "@/app/lib/site";

type Json = Record<string, unknown>;

// Renders a JSON-LD script tag. Safe to use in Server Components.
export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// Put once in app/layout.tsx: <JsonLd data={organizationSchema()} />
export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    alternateName: site.legalName,
    slogan: site.tagline,
    url: site.url,
    logo: absoluteUrl(site.logo),
    image: absoluteUrl(site.ogImage),
    description: site.description,
    email: site.email,
    telephone: site.phone,
    address: { "@type": "PostalAddress", ...site.address },
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    sameAs: Object.values(site.social).filter(Boolean),
  };
}

export function courseSchema({
  name,
  description,
  path,
  ageRange,
  duration, // ISO 8601, e.g. "P12W" for 12 weeks
}: {
  name: string;
  description: string;
  path: string;
  ageRange: string;
  duration?: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "en",
    educationalLevel: `Ages ${ageRange}`,
    provider: { "@id": absoluteUrl("/#organization") },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["Onsite", "Online"], // TODO: adjust to what you actually offer
      location: { "@type": "Place", name: "Nairobi, Kenya" },
      ...(duration ? { courseWorkload: duration } : {}),
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
