import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SilentOps™ - L'infrastructure élégante derrière l'impact",
  description: "MVP no-code, automatisation, shadow CTO. Services haut de gamme pour startups et PME en transformation digitale. Audit gratuit Silent Check.",
  keywords: "MVP, no-code, automatisation, shadow CTO, startup, transformation digitale, infrastructure, développement",
  authors: [{ name: "SilentOps™" }],
  creator: "SilentOps™",
  publisher: "SilentOps™",
  robots: "index, follow",
  openGraph: {
    title: "SilentOps™ - L'infrastructure élégante derrière l'impact",
    description: "MVP no-code, automatisation, shadow CTO. Services haut de gamme pour startups et PME en transformation digitale.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "SilentOps™ - L'infrastructure élégante derrière l'impact",
    description: "MVP no-code, automatisation, shadow CTO. Services haut de gamme pour startups et PME en transformation digitale.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A3D2E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className={`${inter.className} bg-silent-dark text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
