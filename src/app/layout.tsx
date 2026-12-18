import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const title = "Hikari | Made-to-measure curtains & blinds in Bangkok";
const description =
  "Curtains, sheers and blinds made to measure for your windows. Free home measuring and installation across greater Bangkok.";

// Absolute base for share images. On Vercel the production URL is picked up automatically;
// set NEXT_PUBLIC_SITE_URL when hosting elsewhere.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  // The image itself comes from app/opengraph-image.tsx
  openGraph: { type: "website", siteName: "Hikari", locale: "en_US", title, description },
  twitter: { card: "summary_large_image", title, description },
  // A demo for a studio that doesn't exist, so it stays out of search results
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
