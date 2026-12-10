import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SECTOR #311 — Custom Linux Operating System",
  description: "A custom Linux operating system built from scratch using Linux From Scratch. Minimal by design. Engineered through experimentation.",
  keywords: ["Linux", "Linux From Scratch", "custom OS", "cybersecurity", "operating system", "SECTOR #311"],
  authors: [{ name: "Department of CSE (Cybersecurity), Sri Eshwar College of Engineering" }],
  openGraph: {
    title: "SECTOR #311 — Custom Linux Operating System",
    description: "A custom Linux operating system built from scratch using Linux From Scratch.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col" style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
        fontFamily: "var(--font-sans)"
      }}>
        {children}
      </body>
    </html>
  );
}