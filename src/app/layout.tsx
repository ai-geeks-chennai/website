import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://aigeekschennai.vercel.app"
  ),
  title: {
    default: `${siteConfig.name} — Building the Future of AI, Together`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.hero.description,
  keywords: [
    "AI Geeks Chennai",
    "AI Community Chennai",
    "Generative AI Chennai",
    "Agentic AI",
    "Chennai AI Sangamam",
    "Prompt Wars",
    "AI Meetups Chennai",
    "Machine Learning Community",
  ],
  openGraph: {
    title: `${siteConfig.name} — Building the Future of AI, Together`,
    description: siteConfig.hero.description,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.logoPath,
        width: 800,
        height: 800,
        alt: "AI Geeks Chennai Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#050b14] font-sans text-[#e6eff8] antialiased">
        {children}
      </body>
    </html>
  );
}
