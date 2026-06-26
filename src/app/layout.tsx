import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ÉlectroDZ — Électroménager & Climatisation en Algérie",
  description:
    "Lave-linge, climatiseurs, réfrigérateurs et tout l'électroménager au meilleur prix. Livraison partout en Algérie, paiement à la livraison et garantie officielle.",
  metadataBase: new URL("https://electrodz.dz"),
  openGraph: {
    title: "ÉlectroDZ — Électroménager & Climatisation en Algérie",
    description:
      "Le meilleur de l'électroménager, livré chez vous partout en Algérie.",
    locale: "fr_DZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-ink">
        <Providers>
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
