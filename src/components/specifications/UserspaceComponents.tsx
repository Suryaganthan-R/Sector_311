"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { userspaceComponents } from "@/data/features";

export function UserspaceComponents() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/30">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">THE COMPONENTS UNDERNEATH</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            USERSPACE<br />COMPONENTS
          </h2>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          {userspaceComponents.map((component, index) => (
            <motion.div
              key={component.name}
              className="relative group p-6 md:p-8 bg-bg-primary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
              onClick={() => setExpanded(expanded === index ? null : index)}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display font-bold text-xl md:text-2xl text-text-primary mb-2">{component.name}</div>
                  <div className="font-mono text-sm text-text-muted">
                    {expanded === index ? "Click to collapse" : "Click to expand"}
                  </div>
                </div>
                <motion.div
                  className="w-8 h-8 flex items-center justify-center bg-accent-primary/10 border border-accent-primary/30 rounded transition-all"
                  animate={{ rotate: expanded === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-primary">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </motion.div>
              </div>

              <motion.div
                initial={false}
                animate={{ height: expanded === index ? "auto" : 0, opacity: expanded === index ? 1 : 0, paddingTop: expanded === index ? 16 : 0 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-border text-text-muted leading-relaxed">
                  {component.description}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 p-6 md:p-8 bg-bg-primary/50 backdrop-blur-sm border border-border"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 flex items-center justify-center bg-warning/10 border border-warning/30 rounded shrink-0 mt-0.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-warning mb-2">MINIMAL BY DESIGN</div>
              <p className="text-text-muted leading-relaxed">
                The userspace is intentionally minimal. Further utilities and capabilities are planned 
                for subsequent builds as the system evolves through iterative development.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}