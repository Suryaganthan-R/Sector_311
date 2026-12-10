"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { distributionConfig } from "@/config/distribution";

const navItems = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#specifications", label: "SPECIFICATIONS" },
  { href: "#architecture", label: "ARCHITECTURE" },
  { href: "#terminal", label: "TERMINAL" },
  { href: "#roadmap", label: "ROADMAP" },
  { href: "#download", label: "DOWNLOAD" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBgOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(8, 10, 9, 0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid #272E27" : "none",
        }}
      >
        <Link href="#home" className="flex items-center gap-3 font-display font-bold text-xl tracking-tight text-text-primary hover:text-accent-primary transition-colors">
          <span className="relative">
            {distributionConfig.name}
            <span className="absolute -top-1 right-0 text-accent-primary text-xs font-mono">v1.0</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative font-mono text-xs uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:w-0 after:bg-accent-primary after:transition-all hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={distributionConfig.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative px-5 py-2 font-mono text-xs uppercase tracking-wider text-bg-primary bg-accent-primary hover:bg-accent-secondary transition-colors overflow-hidden before:absolute before:inset-0 before:bg-accent-secondary before:translate-x-[-100%] before:transition-transform hover:before:translate-x-0"
          >
            <span className="relative z-10">DOWNLOAD v1.0</span>
          </a>
        </div>

        <button
          className="md:hidden p-2 text-text-primary hover:text-accent-primary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </motion.nav>

      <motion.div
        className="md:hidden fixed top-0 right-0 h-full w-full max-w-sm bg-bg-secondary border-l border-border z-40 p-6"
        initial={{ x: "100%" }}
        animate={{ x: mobileOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        <div className="flex flex-col h-full">
          <nav className="flex-1">
            <ul className="space-y-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-sm uppercase tracking-wider text-text-muted hover:text-text-primary transition-colors block"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="pt-6 border-t border-border">
            <a
              href={distributionConfig.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-5 py-3 text-center font-mono text-xs uppercase tracking-wider text-bg-primary bg-accent-primary hover:bg-accent-secondary transition-colors block"
              onClick={() => setMobileOpen(false)}
            >
              DOWNLOAD v1.0
            </a>
          </div>
        </div>
      </motion.div>

      {mobileOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}