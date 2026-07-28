import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { personal } from "@/data/profile";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const siteUrl = "https://maheshmadar.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${personal.displayName} — ${personal.titles[0]}`,
  description: personal.summary,
  keywords: [
    "Mahesh Madar",
    "Software Engineer",
    "Backend Developer",
    "AWS",
    "Java Developer",
    "Android Kotlin Developer",
    "IoT Systems",
    "BMS College of Engineering",
  ],
  authors: [{ name: personal.name }],
  openGraph: {
    title: `${personal.displayName} — ${personal.titles[0]}`,
    description: personal.summary,
    url: siteUrl,
    siteName: personal.displayName,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.displayName} — ${personal.titles[0]}`,
    description: personal.summary,
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.titles[0],
    email: personal.email,
    telephone: personal.phone,
    address: personal.location,
    url: siteUrl,
    sameAs: [personal.linkedin, personal.github],
  };

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
