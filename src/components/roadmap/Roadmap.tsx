"use client";

import { motion } from "framer-motion";
import { currentFoundation, futureDevelopment } from "@/data/features";

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 md:py-32 px-6 bg-bg-primary">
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
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">THE NEXT EVOLUTION</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            DEVELOPMENT<br />ROADMAP
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 flex items-center justify-center bg-accent-primary/10 border border-accent-primary/30 rounded">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-primary">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-accent-primary">CURRENT FOUNDATION</div>
                  <div className="font-display font-bold text-2xl text-text-primary">IMPLEMENTED</div>
                </div>
              </div>
              
              <div className="space-y-3">
                {currentFoundation.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-bg-secondary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                  >
                    <div className="w-8 h-8 flex items-center justify-center bg-accent-primary/10 border border-accent-primary/30 rounded shrink-0 mt-0.5">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent-primary">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="text-text-primary leading-relaxed">{item}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-accent-primary/5 border border-accent-primary/20 rounded-lg">
              <p className="font-mono text-xs uppercase tracking-wider text-accent-primary">
                Foundation complete. Ready for graphical layer integration.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 flex items-center justify-center bg-warning/10 border border-warning/30 rounded">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-warning">FUTURE DEVELOPMENT</div>
                  <div className="font-display font-bold text-2xl text-text-primary">PLANNED</div>
                </div>
              </div>
              
              <div className="space-y-4">
                {futureDevelopment.map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="relative group p-5 bg-bg-secondary/50 backdrop-blur-sm border border-border hover:border-warning/50 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-warning opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-warning/10 border border-warning/30 rounded shrink-0 mt-0.5">
                        <span className="font-display font-bold text-xl text-warning">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-display font-bold text-lg text-text-primary mb-1">{item.title}</div>
                        <p className="text-text-muted text-sm">{item.description}</p>
                      </div>
                      <motion.div
                        className="px-3 py-1 text-xs font-mono uppercase tracking-wider bg-warning/10 border border-warning/30 text-warning rounded"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        {item.status.toUpperCase()}
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
              <p className="font-mono text-xs uppercase tracking-wider text-warning">
                Future features are not implemented. Timeline subject to change.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-accent-primary/30 to-transparent -translate-x-1/2" />
            
            <div className="relative flex items-center justify-between">
              <div className="relative z-10 w-1/2 pr-8 text-right">
                <div className="bg-bg-secondary/50 backdrop-blur-sm border border-border p-6 rounded-lg">
                  <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-2">PHASE 1</div>
                  <div className="font-display font-bold text-xl text-text-primary mb-2">FOUNDATION COMPLETE</div>
                  <p className="text-text-muted text-sm">LFS base, TTY interface, SquashFS, initramfs boot</p>
                </div>
              </div>
              
              <div className="relative z-10 w-16 h-16 flex items-center justify-center bg-bg-primary border-2 border-accent-primary rounded-full">
                <span className="font-display font-bold text-2xl text-accent-primary">→</span>
              </div>
              
              <div className="relative z-10 w-1/2 pl-8 text-left">
                <div className="bg-bg-secondary/50 backdrop-blur-sm border border-warning/30 p-6 rounded-lg">
                  <div className="font-mono text-xs uppercase tracking-widest text-warning mb-2">PHASE 2</div>
                  <div className="font-display font-bold text-xl text-text-primary mb-2">GRAPHICAL LAYER</div>
                  <p className="text-text-muted text-sm">Wayland, Hyprland, desktop utilities, installation</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}