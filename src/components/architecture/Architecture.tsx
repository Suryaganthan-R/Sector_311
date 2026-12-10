"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { bootFlowSteps } from "@/data/features";

export function Architecture() {
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, 2000], [0, 1]);

  return (
    <section id="architecture" className="relative py-24 md:py-32 px-6 bg-bg-primary">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">FROM BOOT TO RUNTIME</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            BOOT<br />ARCHITECTURE
          </h2>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-accent-primary/30 to-transparent" />
            
            {bootFlowSteps.map((step, index) => (
              <motion.div
                key={step.step}
                className="relative flex mb-16 md:mb-20 last:mb-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.15 }}
              >
                <div className={index % 2 === 0 ? "w-1/2 pr-12 md:pr-16 text-right" : "w-1/2 pl-12 md:pl-16 ml-auto"}>
                  <div className="relative">
                    <div className="absolute top-4 md:top-6 left-0 right-0 flex items-center justify-center pointer-events-none">
                      <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-bg-primary border-2 border-accent-primary flex items-center justify-center">
                        <span className="font-display font-bold text-xl md:text-2xl text-accent-primary">{step.step}</span>
                      </div>
                    </div>
                    
                    <div className="bg-bg-secondary/50 backdrop-blur-sm border border-border p-6 md:p-8 relative z-10">
                      <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-3">
                        {step.title}
                      </div>
                      <p className="text-text-muted leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className={index % 2 === 0 ? "w-1/2" : "w-1/2"} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-16 md:mt-24 p-6 md:p-8 bg-bg-secondary/30 backdrop-blur-sm border border-border relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/5 via-transparent to-transparent" />
          <div className="relative z-10 flex items-start gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-warning/10 border border-warning/30 rounded shrink-0 mt-0.5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-xl text-warning mb-3">IMPORTANT TECHNICAL NOTE</div>
              <p className="text-text-muted leading-relaxed max-w-3xl">
                SECTOR #311 uses an initramfs-based boot process to initialize its early userspace environment 
                and prepare the system for operation. Its root filesystem uses SquashFS, a compressed, read-only 
                filesystem format commonly used for live Linux environments. The system operates as a RAM-based 
                live environment without requiring a conventional installation.
              </p>
              <p className="text-text-primary leading-relaxed mt-3 font-medium">
                Changes made during a session may not survive a reboot unless a separate persistence mechanism is configured.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}