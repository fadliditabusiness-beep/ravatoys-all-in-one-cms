import type { Metadata, Viewport } from "next";
import { Quicksand } from "next/font/google";
import JsonLd from "@/components/atoms/JsonLd";
import { absoluteUrl, siteConfig } from "@/lib/data";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "RAVA Toys | Mainan Edukatif Anak Indonesia",
    template: "%s | RAVA Toys",
  },
  description:
    "RAVA Toys menghadirkan mainan edukatif, sensory play, flashcard, dan aktivitas belajar anak yang aman, ramah lingkungan, dan dikirim ke seluruh Indonesia.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.name,
    title: "RAVA Toys | Mainan Edukatif Anak Indonesia",
    description:
      "Mainan edukatif, sensory play, dan aktivitas belajar anak yang aman dan menyenangkan. Belajar sambil bermain, dikirim ke seluruh Indonesia.",
    images: [{ url: "/assets/images/hero-home.png" }],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00203b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`scroll-smooth ${quicksand.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.url,
            logo: absoluteUrl(siteConfig.logo),
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteConfig.name,
            url: siteConfig.url,
          }}
        />
      </head>
      <body className="font-body-md overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
