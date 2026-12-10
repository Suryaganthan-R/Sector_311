"use client";

import { motion } from "framer-motion";

const showcaseItems = [
  {
    title: "CHROOT DEMONSTRATION",
    description: "Entering the SECTOR #311 build environment via chroot",
    commands: [
      "root@sector311:/# chroot /mnt/sector311 /bin/bash",
      "root@sector311:/# ",
    ],
    output: "SECTOR #311 Build Environment\nLinux From Scratch Base System",
  },
  {
    title: "HOSTNAME OUTPUT",
    description: "System identification and project attribution",
    commands: [
      "root@sector311:~# hostname",
      "root@sector311:~# ",
    ],
    output: "Department of CSE(Cybersecurity) SECE",
  },
  {
    title: "OS RELEASE INFORMATION",
    description: "Operating system release details",
    commands: [
      "root@sector311:~# cat /etc/os-release",
      "root@sector311:~# ",
    ],
    output: 'NAME="SECE Cyber Dept Linux"\nVERSION="v1.0"\nID=sector311\nPRETTY_NAME="SECTOR #311"',
  },
  {
    title: "FILESYSTEM STRUCTURE",
    description: "Live filesystem hierarchy inspection",
    commands: [
      "root@sector311:~# ls -la /",
      "root@sector311:~# ",
    ],
    output: "total 64\ndrwxr-xr-x 17 root root 4096 Jan 1 00:00 .\ndrwxr-xr-x 17 root root 4096 Jan 1 00:00 ..\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 bin\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 boot\ndrwxr-xr-x  5 root root  360 Jan 1 00:00 dev\ndrwxr-xr-x 45 root root 4096 Jan 1 00:00 etc\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 home\ndrwxr-xr-x  8 root root 4096 Jan 1 00:00 lib\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 media\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 mnt\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 opt\ndrwxr-xr-x 97 root root    0 Jan 1 00:00 proc\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 root\ndrwxr-xr-x 10 root root 4096 Jan 1 00:00 run\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 sbin\ndrwxr-xr-x  2 root root 4096 Jan 1 00:00 srv\ndrwxr-xr-x 97 root root    0 Jan 1 00:00 sys\ndrwxrwxrwt  2 root root 4096 Jan 1 00:00 tmp\ndrwxr-xr-x 10 root root 4096 Jan 1 00:00 usr\ndrwxr-xr-x 11 root root 4096 Jan 1 00:00 var",
  },
];

export function SystemShowcase() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-bg-secondary/30">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">MINIMAL. COMMAND-DRIVEN.</span>
          <h2 className="font-display font-bold uppercase tracking-tight mt-4 text-4xl md:text-5xl lg:text-6xl text-text-primary">
            SYSTEM<br />SHOWCASE
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
        >
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="relative group bg-bg-primary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="p-6">
                <div className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-2">
                  {item.title}
                </div>
                <p className="text-text-muted text-sm mb-6">{item.description}</p>
                
                <div className="terminal-glow bg-bg-secondary border border-border rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-bg-primary border-b border-border flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-warning" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="font-mono text-xs text-text-muted ml-2">ILLUSTRATIVE</span>
                  </div>
                  
                  <div className="p-4 font-mono text-sm leading-relaxed">
                    <div className="space-y-1 text-accent-primary">
                      {item.commands.map((cmd, i) => (
                        <div key={i}>{cmd}</div>
                      ))}
                    </div>
                    <div className="mt-2 text-text-primary whitespace-pre-wrap">{item.output}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 p-6 md:p-8 bg-bg-primary/50 backdrop-blur-sm border border-border text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          <div className="font-display font-bold text-xl text-warning mb-3 flex items-center justify-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            ILLUSTRATIVE TERMINAL OUTPUTS
          </div>
          <p className="text-text-muted leading-relaxed max-w-2xl mx-auto">
            The terminal outputs above are illustrative representations based on the documented system behavior. 
            Actual screenshots from the development environment will replace these mockups when available. 
            No graphical desktop environment exists in the current build.
          </p>
        </motion.div>
      </div>
    </section>
  );
}