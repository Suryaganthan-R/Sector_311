"use client";

import { motion } from "framer-motion";
import { distributionConfig } from "@/config/distribution";

export function Download() {
  const hasDownloadUrl = !!distributionConfig.downloadUrl;

  return (
    <section id="download" className="relative py-24 md:py-32 px-6 bg-bg-primary">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(183,255,54,0.02)] to-transparent" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">GET YOUR HANDS ON SECTOR #311</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            DOWNLOAD<br />v1.0
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          <div className="relative bg-bg-secondary/50 backdrop-blur-sm border border-border rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/5 via-transparent to-transparent" />
            
            <div className="relative p-8 md:p-12 text-center">
              <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-4">ISO RELEASE</div>
              
              <div className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-1">
                {distributionConfig.name}
              </div>
              <div className="font-display font-bold text-2xl md:text-3xl text-accent-primary mb-8">
                {distributionConfig.version}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-bg-primary/50 border border-border rounded-lg">
                  <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-1">FILE SIZE</div>
                  <div className="font-display font-bold text-lg text-text-primary">{distributionConfig.isoSize}</div>
                </div>
                <div className="p-4 bg-bg-primary/50 border border-border rounded-lg">
                  <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-1">BASE</div>
                  <div className="font-mono text-sm text-text-primary">{distributionConfig.base}</div>
                </div>
                <div className="p-4 bg-bg-primary/50 border border-border rounded-lg">
                  <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-1">BOOT MODES</div>
                  <div className="font-mono text-sm text-text-primary">{distributionConfig.supportedBootModes.split(" and ")[0]}</div>
                </div>
                <div className="p-4 bg-bg-primary/50 border border-border rounded-lg">
                  <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-1">FORMAT</div>
                  <div className="font-mono text-sm text-text-primary">ISO</div>
                </div>
              </div>

              <div className="mb-8">
                {hasDownloadUrl ? (
                  <a
                    href={distributionConfig.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-block w-full max-w-xs px-8 py-5 font-mono text-sm uppercase tracking-wider text-bg-primary bg-accent-primary hover:bg-accent-secondary transition-colors overflow-hidden before:absolute before:inset-0 before:bg-accent-secondary before:translate-x-[-100%] before:transition-transform hover:before:translate-x-0"
                  >
                    <span className="relative z-10">DOWNLOAD ISO v1.0</span>
                  </a>
                ) : (
                  <button
                    disabled
                    className="relative inline-block w-full max-w-xs px-8 py-5 font-mono text-sm uppercase tracking-wider text-text-muted bg-border border border-border cursor-not-allowed"
                  >
                    <span className="relative z-10">DOWNLOAD LINK COMING SOON</span>
                  </button>
                )}
              </div>

              <div className="text-text-muted text-sm">
                Download source: <span className="text-text-primary font-mono">Google Drive</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        >
          <div className="p-6 bg-bg-secondary/50 backdrop-blur-sm border border-border rounded-lg text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-3">RELEASE INFO</div>
            <p className="text-text-muted text-sm leading-relaxed">
              Build v1.0 — Experimental development build. Minimal CLI-based TTY environment.
            </p>
          </div>

          <div className="p-6 bg-bg-secondary/50 backdrop-blur-sm border border-border rounded-lg text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-3">INSTALLATION GUIDE</div>
            <p className="text-text-muted text-sm leading-relaxed">
              VirtualBox recommended. See testing guide for detailed instructions.
            </p>
          </div>

          <div className="p-6 bg-bg-secondary/50 backdrop-blur-sm border border-border rounded-lg text-center">
            <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-3">CHECKSUM</div>
            <p className="text-text-muted text-sm leading-relaxed">
              SHA256 checksum will be published with the official release.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 p-6 md:p-8 bg-warning/5 border border-warning/20 rounded-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-warning/10 border border-warning/30 rounded shrink-0 mt-0.5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-warning mb-2">EXPERIMENTAL BUILD — TEST RESPONSIBLY</div>
              <ul className="text-text-muted text-sm space-y-1 leading-relaxed">
                <li>• Testing must be performed inside VirtualBox</li>
                <li>• USB flash drive boot support remains experimental</li>
                <li>• Do not flash the current image to a USB drive</li>
                <li>• Do not run the current image on physical hardware</li>
                <li>• Features and behavior may change as development progresses</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}