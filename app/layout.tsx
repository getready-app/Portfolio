import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const siteUrl = "https://portfolio-mohamed-aiteur.vercel.app";
const onVercel = process.env.VERCEL === "1";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohamed Aiteur — Développeur web & contrôleur de gestion",
    template: "%s · Mohamed Aiteur",
  },
  description:
    "Développeur web en alternance et contrôleur de gestion. Découvrez mes projets web, mobile, transport et automatisation.",
  applicationName: "Portfolio de Mohamed Aiteur",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Mohamed Aiteur",
    title: "Mohamed Aiteur — Développeur web & contrôleur de gestion",
    description:
      "Des outils numériques utiles, au croisement du développement web et de la gestion.",
    images: [{ url: "/images/og/home.png", width: 1200, height: 630, alt: "Mohamed Aiteur — Développeur web et contrôleur de gestion" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Aiteur — Développeur web & contrôleur de gestion",
    description:
      "Des outils numériques utiles, au croisement du développement web et de la gestion.",
    images: ["/images/og/home.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#101615" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        {children}
        {onVercel && <>
          <Analytics />
          <SpeedInsights />
        </>}
      </body>
    </html>
  );
}
