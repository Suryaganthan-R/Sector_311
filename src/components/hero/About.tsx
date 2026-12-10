"use client";

import { motion } from "framer-motion";
import { distributionConfig } from "@/config/distribution";

export function About() {
  const philosophy = [
    "Building Linux from its foundations",
    "Understanding system architecture",
    "Creating a minimal operating environment",
    "Experimenting with boot processes and filesystems",
    "Expanding the system through iterative development",
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 px-6 bg-bg-primary">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-primary" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">FROM THE GROUND UP</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            BUILT FROM<br />THE FOUNDATIONS
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 } }
          >
            <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-xl">
              SECTOR #311 is a custom Linux operating system developed using Linux From Scratch (LFS). 
              The project focuses on understanding and constructing a Linux environment from its foundations, 
              building a minimal live system that boots directly into a TTY session.
            </p>

            <div className="space-y-4">
              {philosophy.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-bg-secondary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <span className="font-mono text-accent-primary text-sm shrink-0 mt-1">{index + 1}.</span>
                  <span className="text-text-primary">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <div className="relative bg-bg-secondary border border-border p-8 md:p-12">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-accent-primary" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-accent-primary" />
              
              <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-6">PROJECT ORIGIN</div>
              
              <div className="space-y-3 text-text-primary">
                <p className="font-display font-bold text-2xl md:text-3xl uppercase tracking-tight">
                  {distributionConfig.department}
                </p>
                <p className="text-text-muted font-medium">{distributionConfig.college}</p>
              </div>

              <div className="mt-10 pt-10 border-t border-border">
                <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-4">CURRENT BUILD</div>
                <div className="grid grid-cols-2 gap-4 text-text-primary">
                  <div>
                    <span className="text-text-muted text-sm block mb-1">VERSION</span>
                    <span className="font-display font-bold text-xl">{distributionConfig.version}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-sm block mb-1">BASE</span>
                    <span className="font-mono text-sm">{distributionConfig.base}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-sm block mb-1">INTERFACE</span>
                    <span className="font-mono text-sm">{distributionConfig.interface}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-sm block mb-1">STATUS</span>
                    <span className="font-mono text-sm text-warning">{distributionConfig.developmentStage}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 w-32 h-32 bg-accent-primary/10 rounded-full border border-accent-primary/20 blur-3xl" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}