import type { Metadata } from "next";
import { Bebas_Neue, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileEstimateButton from "@/components/MobileEstimateButton";
import { business } from "@/lib/content";

/**
 * Fonts are self-hosted via next/font (handles `display: swap` and avoids a
 * render-blocking <link>). Each exposes a CSS variable the Tailwind theme
 * references as `font-display` (Bebas Neue) and `font-body` (Poppins).
 */
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${business.name} — Knockout Exterior Cleaning in ${business.regionShort}`,
  description:
    `Family-owned pressure washing, house washing and paver sealing in ${business.region}. ` +
    `Licensed & insured, warranty-backed, ${business.reviewCount}+ five-star reviews. Get your free estimate.`,
  openGraph: {
    title: `${business.name} — Championship-level exterior cleaning`,
    description:
      `Knockout-clean driveways, siding and pavers in ${business.region}. Family owned, licensed & insured.`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${poppins.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileEstimateButton />
      </body>
    </html>
  );
}
