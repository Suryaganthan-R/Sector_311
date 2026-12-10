"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { distributionConfig } from "@/config/distribution";

interface FooterLink {
  label: string;
  href: string;
  disabled?: boolean;
}

const footerLinks = [
  {
    title: "PROJECT",
    links: [
      { label: "About SECTOR #311", href: "#about" },
      { label: "Technical Specifications", href: "#specifications" },
      { label: "Boot Architecture", href: "#architecture" },
      { label: "Directory Hierarchy", href: "#filesystem" },
    ] as FooterLink[],
  },
  {
    title: "SYSTEM",
    links: [
      { label: "Interactive Terminal", href: "#terminal" },
      { label: "System Showcase", href: "#terminal" },
      { label: "Development Roadmap", href: "#roadmap" },
      { label: "Download v1.0", href: "#download" },
    ] as FooterLink[],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "GitHub Repository", href: distributionConfig.githubUrl || "#", disabled: !distributionConfig.githubUrl },
      { label: "Documentation", href: distributionConfig.documentationUrl || "#", disabled: !distributionConfig.documentationUrl },
      { label: "Release Notes", href: distributionConfig.releaseNotesUrl || "#", disabled: !distributionConfig.releaseNotesUrl },
      { label: "Checksum Verification", href: "#", disabled: true },
    ] as FooterLink[],
  },
];

export function Footer() {
  return (
    <footer className="relative py-16 md:py-24 px-6 bg-bg-secondary/50 border-t border-border">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-primary to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-8 md:gap-12 mb-16">
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link href="#home" className="flex items-center gap-3 font-display font-bold text-2xl md:text-3xl tracking-tight text-text-primary hover:text-accent-primary transition-colors mb-6 inline-block">
              {distributionConfig.name}
            </Link>
            <p className="font-display font-medium text-lg md:text-xl text-accent-primary mb-6 leading-tight">
              BUILT FROM SCRATCH.<br />ENGINEERED WITH PURPOSE.
            </p>
            <p className="text-text-muted leading-relaxed max-w-xs">
              A custom Linux operating system developed using Linux From Scratch. 
              Minimal by design. Engineered through experimentation.
            </p>
          </motion.div>

          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 + sectionIndex * 0.1 }}
            >
              <h4 className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={link.label}>
                    {link.disabled ? (
                      <span className="text-text-muted/50 text-sm hover:text-text-muted/50 transition-colors cursor-not-allowed">
                        {link.label}
                      </span>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-text-muted hover:text-accent-primary transition-colors text-sm font-mono"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <div className="text-center md:text-left">
            <p className="font-mono text-sm text-text-muted">
              {distributionConfig.department}
            </p>
            <p className="font-mono text-sm text-text-muted">
              {distributionConfig.college}
            </p>
          </div>

          <div className="flex items-center gap-6 text-text-muted text-sm font-mono">
            <span>Build v1.0</span>
            <span className="text-border">|</span>
            <span>Experimental</span>
            <span className="text-border">|</span>
            <span>Linux From Scratch</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}