import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Great_Vibes } from "next/font/google";
import "./globals.css";
import { SeasonProvider } from "@/components/SeasonProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Murmure des Messages",
    template: "%s — Murmure des Messages",
  },
  description:
    "Découvrez les romans de Murmure des Messages — dark romance et romantasy qui murmurent à votre âme.",
  openGraph: {
    title: "Murmure des Messages",
    description: "Des histoires de dark romance et de romantasy qui murmurent à votre âme.",
    type: "website",
    locale: "fr_FR",
    url: "https://murmuredesmessages.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${cormorant.variable} ${dmSans.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <SeasonProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </SeasonProvider>
      </body>
    </html>
  );
}
