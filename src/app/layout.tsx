import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Geist, Fraunces } from "next/font/google";
import "./globals.css";
import "./editorial.css";
import "./studio.css";
import Analytics from "@/components/Analytics";
import ImageProtection from "@/components/ImageProtection";
import ScrollTopButton from "@/components/ScrollTopButton";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import StickyCta from "@/components/StickyCta";
import JsonLd from "@/components/JsonLd";
import { graph, organizationSchema, personSchema, websiteSchema } from "@/lib/seo";
import { GOOGLE_SITE_VERIFICATION, SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: "700",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#293428",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Klinik Psikolog Rabia Bakıcı | Çocuk ve Ergen Psikoloğu",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Başakşehir ve Eyüpsultan’da 2–14 yaş arası çocuk ve ergenler için psikolojik destek, oyun terapisi ve ebeveyn danışmanlığı. Görüşme saatleri ve randevu.",
  authors: [{ name: "Rabia Bakıcı", url: `${SITE_URL}/hakkimda` }],
  creator: "Rabia Bakıcı",
  publisher: "Rabia Bakıcı",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  category: "health",
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
};

/** Site geneli varlıklar; sayfa özel şemaları bu düğümlere @id ile bağlanır. */
const SITE_GRAPH = graph(organizationSchema(), personSchema(), websiteSchema());

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${geistSans.variable} ${fraunces.variable} ${display.variable} antialiased`}>
        <JsonLd data={SITE_GRAPH} />
        <a href="#icerik" className="skip-link">
          İçeriğe geç
        </a>
        <ImageProtection />
        <SiteHeader />
        <main id="icerik">{children}</main>
        <SiteFooter />
        <ScrollTopButton />
        <StickyCta />
        <Analytics />
      </body>
    </html>
  );
}
