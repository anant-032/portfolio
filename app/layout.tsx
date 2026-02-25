import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anant | Computer Science Engineer",
  description: "Computer Science Engineer focused on backend systems and intelligent applications. Portfolio showcases scalable, efficient software and technical depth.",
  openGraph: {
    title: "Anant | Computer Science Engineer",
    description: "Engineering student building scalable backend systems and intelligent software. Relevant projects include AI-assisted tools and cloud-native architectures.",
    url: "https://example.com", // replace with actual domain
    siteName: "Anant's Portfolio",
    images: [
      {
        url: "https://example.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anant's Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

// viewport metadata is the proper place to configure theme colors in Next.js 16
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
