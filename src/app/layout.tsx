import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { WhatsAppProvider } from "@/context/WhatsAppContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://fadyamin.com"
  ),
  title: "FADY AMIN | Construction & Finishing in Cairo, Egypt",
  description:
    "FADY AMIN is a construction and finishing office in Mokattam, Cairo, Egypt — interior finishing, external & site works, landscaping, smart homes, and subcontracting.",
  openGraph: {
    title: "FADY AMIN | Construction & Finishing",
    description:
      "Designing spaces and creating value through precision construction, turnkey interior finishing, and trusted subcontracting across Egypt.",
    type: "website",
    images: [assetPath("/images/hero/hero-optimized.webp")],
  },
  icons: {
    icon: [
      { url: assetPath("/favicon.svg"), type: "image/svg+xml" },
      { url: assetPath("/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
      { url: assetPath("/favicon.ico"), sizes: "any" },
    ],
    shortcut: [assetPath("/favicon.ico")],
    apple: [{ url: assetPath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  manifest: assetPath("/site.webmanifest"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* DM Sans (clean neo-grotesk similar to SequelSans),
            IBM Plex Mono (architectural mono similar to PPFraktionMono),
            Cairo (crisp Arabic RTL typography) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-brand-canvas text-brand-black antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "GeneralContractor",
              name: "Fady Amin | Construction & Finishing",
              url: "https://fadyamin.com",
              telephone: "+201222876836",
              email: "fady.g.amin89@gmail.com",
              image: "https://fadyamin.com/images/hero/hero-optimized.webp",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Mokattam, Middle Plateau, 3rd District, Florenta Project, Building 11",
                addressLocality: "Cairo",
                addressCountry: "EG",
              },
              areaServed: [
                "Cairo",
                "Mokattam",
                "New Cairo",
                "Fifth Settlement",
                "Sheikh Zayed City",
                "6th of October City",
                "Badr City",
                "New Fayoum",
              ],
            }),
          }}
        />
        <LanguageProvider>
          <WhatsAppProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <WhatsAppWidget />
          </WhatsAppProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
