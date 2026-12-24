import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

const ysabeau = localFont({
  src: [
    { path: "../fonts/ysabeau.woff2", style: "normal", weight: "1 1000" },
  ],
  variable: "--font-ysabeau",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Stanley Nwite, hyperrealism artist in graphite and charcoal",
    template: "%s | Stanley Nwite",
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#040404" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={ysabeau.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
