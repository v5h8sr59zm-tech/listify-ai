import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: "Listly AI",
  description: "Générateur de fiches produits optimisées pour Amazon et Etsy",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" style={{overflowX: "hidden", maxWidth: "100vw"}}>
      <body style={{overflowX: "hidden", maxWidth: "100vw", position: "relative"}}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}