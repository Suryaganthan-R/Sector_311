"use client";

import { motion } from "framer-motion";
import { technicalSpecs } from "@/data/features";

export function Specifications() {
  return (
    <section id="specifications" className="relative py-24 md:py-32 px-6 bg-bg-primary">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-gradient-radial from-[rgba(183,255,54,0.02)] via-transparent to-transparent" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">ENGINEERED AT THE CORE</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            TECHNICAL<br />SPECIFICATIONS
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          {technicalSpecs.map((spec, index) => (
            <motion.div
              key={spec.label}
              className="relative group p-6 md:p-8 bg-bg-secondary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
            >
              <div className="absolute top-0 left-0 w-1 h-1 bg-accent-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-1 h-1 bg-accent-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-3">{spec.label}</div>
              <div className="font-display font-medium text-lg md:text-xl leading-relaxed text-text-primary">{spec.value}</div>
              
              <div className="absolute bottom-4 right-4 font-mono text-xs text-accent-primary/30 opacity-0 group-hover:opacity-100 transition-opacity">
                SPEC #{String(index + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <p className="font-mono text-sm uppercase tracking-wider text-text-muted">
            All specifications verified against the current experimental build.
          </p>
        </motion.div>
      </div>
    </section>
  );
}