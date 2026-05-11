import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioData.hero.name} | Personal Portfolio`,
  description: portfolioData.hero.description,
  applicationName: `${portfolioData.hero.name} Portfolio`,
  openGraph: {
    title: `${portfolioData.hero.name} | Personal Portfolio`,
    description: portfolioData.hero.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.hero.name} | Personal Portfolio`,
    description: portfolioData.hero.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
