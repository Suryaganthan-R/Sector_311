import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "SECTOR #311 — Linux From Scratch",
  description:
    "SECTOR #311 is a minimal custom Linux OS built from scratch (LFS). SquashFS + initramfs live ISO, runs entirely in RAM, boots to a TTY.",
  openGraph: {
    title: "SECTOR #311 — Linux From Scratch",
    description: "Minimal custom Linux. Boots to a TTY. Runs in RAM.",
    type: "website",
  },
};
export const viewport: Viewport = { themeColor: "#050806" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mono.variable} fx`}>
      <body className="scan">{children}</body>
    </html>
  );
}
