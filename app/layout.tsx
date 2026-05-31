import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Norte Prime Imóveis | Alto Padrão",
  description:
    "Landing page premium para imóveis de alto padrão, com curadoria exclusiva e experiência imobiliária sofisticada.",
  openGraph: {
    title: "Norte Prime Imóveis",
    description: "Imóveis raros. Curadoria precisa. Experiência silenciosamente premium.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
        width: 1600,
        height: 1067,
        alt: "Residência contemporânea de alto padrão"
      }
    ]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
