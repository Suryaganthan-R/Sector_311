"use client";

import { motion } from "framer-motion";
import { safetyNotices } from "@/data/features";

export function SafetyNotice() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/30">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(255,69,58,0.02)] to-transparent" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-warning">EXPERIMENTAL BUILD. TEST RESPONSIBLY.</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            IMPORTANT<br />SAFETY NOTICE
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          <p className="text-text-muted text-lg leading-relaxed mb-10 text-center">
            SECTOR #311 is currently under active development. This build is intended for controlled testing only.
          </p>

          <div className="bg-bg-primary/50 backdrop-blur-sm border border-warning/30 rounded-lg overflow-hidden">
            <div className="p-6 md:p-8 border-b border-warning/30 bg-warning/5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 flex items-center justify-center bg-warning/10 border border-warning/30 rounded">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div>
                  <div className="font-display font-bold text-xl text-warning">MANDATORY TESTING GUIDELINES</div>
                  <p className="text-text-muted text-sm">Failure to follow these guidelines may result in data loss or system instability.</p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <ol className="space-y-4">
                {safetyNotices.map((notice, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-4 p-4 bg-bg-secondary/50 border border-border rounded-lg hover:border-warning/50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                  >
                    <span className="font-display font-bold text-2xl text-warning/50 shrink-0">{String(index + 1).padStart(2, "0")}</span>
                    <p className="text-text-primary leading-relaxed mt-1">{notice}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <p className="font-mono text-sm uppercase tracking-wider text-text-muted">
            This notice is mandatory and must be acknowledged before testing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}