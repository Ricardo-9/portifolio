import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { RouteCurtain } from "@/components/route-curtain";
const manrope = localFont({
  src: [
    {
      path: "../public/fonts/manrope-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/manrope-semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/manrope-extrabold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ricardo Rocha Alves — Full Stack Developer",
    template: "%s | Ricardo Alves",
  },
  description:
    "Full Stack Developer with strong backend foundations and modern frontend experience. React, Next.js, Node.js, TypeScript, PostgreSQL, and tested REST APIs. Available for remote roles and projects.",
  authors: [{ name: "Ricardo Rocha Alves" }],
  openGraph: {
    title: "Ricardo Rocha Alves — Full Stack Developer",
    description: "Strong backend foundations. Modern frontend execution.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#f7f7f5" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      {/* Grammarly adds attributes before hydration. This escape hatch is limited
          to body attributes; React still checks all descendant components. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="atmosphere" aria-hidden="true" />
        {children}
        <RouteCurtain />
      </body>
    </html>
  );
}
