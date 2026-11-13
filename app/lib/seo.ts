import type { Metadata } from "next";
import { site, absoluteUrl } from "./site";

// Use in app/layout.tsx:  export const metadata = defaultMetadata;
export const defaultMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Coding & Robotics Classes for Kids in Nairobi | LSR",
    template: "%s | LSR",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "coding classes for kids Nairobi",
    "robotics classes Nairobi",
    "coding for kids Kenya",
    "STEM classes Nairobi",
    "CBC coding",
    "MIT App Inventor course",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "Coding & Robotics Classes for Kids in Nairobi | LSR",
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "LSR coding and robotics classes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coding & Robotics Classes for Kids in Nairobi | LSR",
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
  // TODO: paste the token from Google Search Console (HTML tag method)
  verification: { google: "" },
};

// Per-page helper: export const metadata = pageMetadata({...})
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // Next.js replaces (not merges) these objects, so repeat the shared fields
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      title,
      description,
      url: absoluteUrl(path),
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: "LSR coding and robotics classes" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [site.ogImage] },
  };
}
