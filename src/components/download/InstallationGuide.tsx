"use client";

import { motion } from "framer-motion";
import { installationSteps } from "@/data/features";

export function InstallationGuide() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-primary">
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">ENTER THE TEST ENVIRONMENT</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            INSTALLATION /<br />TESTING GUIDE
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
            VirtualBox is the recommended testing environment for the current experimental build.
          </p>

          <div className="space-y-6">
            {installationSteps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative group p-6 md:p-8 bg-bg-secondary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.12 }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex items-start gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-bg-primary border-2 border-accent-primary rounded-full">
                      <span className="font-display font-bold text-2xl md:text-3xl text-accent-primary">{step.number}</span>
                    </div>
                    {index < installationSteps.length - 1 && (
                      <div className="absolute top-20 left-7 w-[2px] h-[calc(100%-5rem)] bg-border" />
                    )}
                  </div>
                  
                  <div className="flex-1 pt-2">
                    <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-2">
                      {step.title}
                    </div>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-12 p-6 md:p-8 bg-bg-secondary/50 backdrop-blur-sm border border-border rounded-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.5 }}
          >
            <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-4">IMPORTANT NOTES</div>
            <ul className="space-y-3 text-text-muted leading-relaxed">
              <li className="flex items-start gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-primary shrink-0 mt-0.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>No specific VM resource requirements are documented. Allocate resources based on your host system capabilities.</span>
              </li>
              <li className="flex items-start gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-primary shrink-0 mt-0.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>No undocumented installation commands exist. The system runs as a live ISO only.</span>
              </li>
              <li className="flex items-start gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-primary shrink-0 mt-0.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Changes made during a session may not persist after reboot without configured persistence.</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}