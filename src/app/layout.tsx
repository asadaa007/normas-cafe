import type { Metadata } from "next";
import { Caveat, Fraunces, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { OrganizationSchema } from "@/components/seo/organization-schema";
import { siteConfig } from "@/lib/data/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://normascafe.com"),
  title: {
    default: "Norma's Cafe | Texas Comfort Food Since 1956",
    template: "%s | Norma's Cafe",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Norma's Cafe | Texas Comfort Food Since 1956",
    description: siteConfig.description,
    siteName: "Norma's Cafe",
    type: "website",
    locale: "en_US",
    images: [{ url: "/logo.webp", alt: "Norma's Cafe" }],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${sourceSans.variable} ${caveat.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <OrganizationSchema />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileOrderBar />
      </body>
    </html>
  );
}
