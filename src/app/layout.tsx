import type { Metadata } from "next";
import { Plus_Jakarta_Sans, EB_Garamond } from "next/font/google";
import "./globals.css";
import { PHARMACY_INFO } from "@/data/pharmacy";
import { LanguageProvider } from "@/context/LanguageContext";
import { CookieBanner } from "@/components/CookieBanner";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans-base",
  subsets: ["latin"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-serif-base",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.farmaciadelportdenia.es"),
  title: {
    default: `${PHARMACY_INFO.name} · Dénia | Tu farmacia de confianza`,
    template: `%s | ${PHARMACY_INFO.name}`,
  },
  description: PHARMACY_INFO.description,
  icons: {
    icon: [{ url: "/cruz-farmacia.svg", type: "image/svg+xml" }],
    shortcut: "/cruz-farmacia.svg",
    apple: "/cruz-farmacia.svg",
  },
  keywords: [
    "Farmacia Del Port",
    "Farmacia en Dénia",
    "Farmacia puerto Dénia",
    "Dermocosmética Dénia",
    "Ofertas farmacia Dénia",
  ],
  openGraph: {
    title: `${PHARMACY_INFO.name} · Dénia`,
    description: PHARMACY_INFO.description,
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${ebGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LanguageProvider>
          {children}
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
