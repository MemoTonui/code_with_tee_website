import localFont from "next/font/local";
import "./globals.css";
import { defaultMetadata } from "@/app/lib/seo";
import { JsonLd, organizationSchema } from "@/components/seo/JsonLd";

// Self-hosted so builds don't depend on fonts.googleapis.com and pages load faster
const display = localFont({
  src: [
    { path: "./fonts/bricolage-grotesque-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/bricolage-grotesque-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/bricolage-grotesque-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "./fonts/atkinson-hyperlegible-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/atkinson-hyperlegible-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const hand = localFont({
  src: [
    { path: "./fonts/kalam-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/kalam-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-hand",
  display: "swap",
});

export const metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE">
      <body className={`${display.variable} ${body.variable} ${hand.variable} font-body`}>
        <JsonLd data={organizationSchema()} />
        {children}
      </body>
    </html>
  );
}
