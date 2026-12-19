import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seoTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.seoDescription,
  applicationName: siteConfig.name,
  keywords: [
    "International Sugar Traders",
    "ICUMSA 45 Sugar Suppliers",
    "ICUMSA 150 Sugar Trading",
    "Basmati Rice Exporters",
    "Non-Basmati Rice Suppliers",
    "Indian Rice Trading",
    "International Rice Traders",
    "Yellow Maize Suppliers",
    "Pearl Millet Exporters",
    "Finger Millet Suppliers",
    "Sorghum Trading",
    "Foxtail Millet Suppliers",
    "Indian Millet Exporters",
    "Global Agro Commodity Trading",
    "International Agro Commodity Brokerage",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
  },
  robots: { index: true, follow: true },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#123B2B",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="min-h-full overflow-x-clip">{children}</body>
    </html>
  );
}
