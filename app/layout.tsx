import localFont from "next/font/local";
import "./globals.css";
import { defaultMetadata } from "@/app/lib/seo";
import { JsonLd, organizationSchema } from "@/components/seo/JsonLd";

// Self-hosted so builds don't depend on fonts.googleapis.com and pages load faster
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-latin-800-normal.woff2", weight: "800", style: "normal" },
    { path: "./fonts/poppins-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE">
      <body className={`${poppins.variable} font-poppins`}>
        <JsonLd data={organizationSchema()} />
        {children}
      </body>
    </html>
  );
}
