import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const ui = Plus_Jakarta_Sans({ variable: "--font-ui", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "SECTOR #311 — Linux From Scratch",
  description: "SECTOR #311: a minimal custom Linux built from scratch. SquashFS + initramfs live ISO, runs in RAM, boots to a TTY. Hyprland desktop planned.",
  openGraph: { title: "SECTOR #311", description: "A Linux distro built from scratch.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#0e0e17" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ui.variable} ${mono.variable} fx`}>
      <body>{children}</body>
    </html>
  );
}
