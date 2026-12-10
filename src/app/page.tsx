"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { distro } from "@/config/distribution";
import { Boot } from "@/components/Boot";
import { Fx } from "@/components/Fx";
import { Nav, SECTIONS } from "@/components/Nav";
import { Terminal } from "@/components/Terminal";
import { Card, Scramble, Section } from "@/components/ui";

const LOGO = `███████╗███████╗ ██████╗████████╗ ██████╗ ██████╗     ██████╗  ██╗ ██╗
██╔════╝██╔════╝██╔════╝╚══██╔══╝██╔═══██╗██╔══██╗    ╚════██╗███║███║
███████╗█████╗  ██║        ██║   ██║   ██║██████╔╝     █████╔╝╚██║╚██║
╚════██║██╔══╝  ██║        ██║   ██║   ██║██╔══██╗     ╚═══██╗ ██║ ██║
███████║███████╗╚██████╗   ██║   ╚██████╔╝██║  ██║    ██████╔╝ ██║ ██║
╚══════╝╚══════╝ ╚═════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝    ╚═════╝  ╚═╝ ╚═╝`;

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [help, setHelp] = useState(false);
  const [dir, setDir] = useState<string | null>(null);
  const done = useCallback(() => { sessionStorage.setItem("booted", "1"); setBooting(false); }, []);

  useEffect(() => {
    if (sessionStorage.getItem("booted")) queueMicrotask(() => setBooting(false));
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "?") setHelp((h) => !h);
      else if (e.key === "Escape") setHelp(false);
      else if (e.key === "/") { e.preventDefault(); document.getElementById("top")?.scrollIntoView({ behavior: "smooth" }); setTimeout(() => dispatchEvent(new Event("focus-terminal")), 400); }
      else if (e.key === "j") scrollBy({ top: 240, behavior: "smooth" });
      else if (e.key === "k") scrollBy({ top: -240, behavior: "smooth" });
      else if (e.key === "g") scrollTo({ top: 0, behavior: "smooth" });
      else if (e.key === "G") scrollTo({ top: 1e6, behavior: "smooth" });
      else if (/^[1-6]$/.test(e.key)) document.getElementById(SECTIONS[+e.key - 1][0])?.scrollIntoView({ behavior: "smooth" });
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  return (
    <>
      <Fx />
      <AnimatePresence>{booting && <Boot onDone={done} />}</AnimatePresence>
      <Nav />

      <main>
        <section id="top" className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-5 pb-16 pt-24">
          <motion.pre
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: booting ? 0 : 1, y: 0 }} transition={{ duration: 0.8 }}
            className="glitch glow hidden overflow-hidden text-[7px] leading-[1.1] text-[var(--g)] sm:block md:text-[10px]" data-t={LOGO}
          >{LOGO}</motion.pre>
          <h1 className="glitch glow text-4xl font-bold text-[var(--g)] sm:hidden" data-t="SECTOR #311">SECTOR #311</h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: booting ? 0 : 1 }} transition={{ delay: 0.4 }} className="space-y-6">
            <p className="max-w-xl text-lg text-[var(--fg)]">
              A minimal Linux built from scratch. Boots to a TTY, runs entirely in RAM.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#download" className="btn"><span>$ ./download --iso v1.0</span></a>
              <a href="#boot" className="btn alt"><span>how it boots →</span></a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: booting ? 0 : 1, y: 0 }} transition={{ delay: 0.6 }}>
            <Terminal />
          </motion.div>
        </section>

        <Section id="system" cmd="neofetch" title="System">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {distro.specs.map(([k, v]) => (
              <Card key={k} className="p-4">
                <p className="text-xs uppercase tracking-widest text-[var(--dim)]">{k}</p>
                <p className="mt-1 font-bold text-[var(--g)]">{v}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="boot" cmd="systemd-analyze" title="Boot flow">
          <ol className="relative space-y-3 border-l border-[var(--g)]/40 pl-6">
            {distro.boot.map(([t, d], i) => (
              <motion.li key={t} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="group relative border border-transparent p-3 transition hover:translate-x-2 hover:border-[var(--g)]/50 hover:bg-[var(--g)]/5">
                <span className="absolute -left-[31px] top-5 h-2.5 w-2.5 bg-[var(--g)] shadow-[0_0_10px_var(--g)] transition group-hover:scale-150" />
                <span className="font-bold text-[var(--g)]">{t}</span>
                <span className="text-[var(--dim)]"> — {d}</span>
              </motion.li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-[var(--dim)]">Changes are lost on reboot unless persistence is configured.</p>
        </Section>

        <Section id="userspace" cmd="ls /usr/bin" title="Userspace">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-5">
            {distro.userspace.map(([n, d]) => (
              <Card key={n} className="p-5">
                <p className="text-xl font-bold text-[var(--g)]">{n}</p>
                <p className="mt-2 text-sm text-[var(--dim)]">{d}</p>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-sm text-[var(--dim)]">Intentionally minimal. More utilities in later builds.</p>
        </Section>

        <Section id="filesystem" cmd="ls /" title="Filesystem">
          <div className="flex flex-wrap gap-2">
            {distro.dirs.map((d) => (
              <button key={d} onClick={() => setDir(d)}
                className={`border px-3 py-2 text-sm transition hover:-translate-y-1 hover:border-[var(--g)] hover:text-[var(--g)] active:scale-90 ${dir === d ? "border-[var(--g)] bg-[var(--g)] text-black hover:text-black" : "border-[var(--line)]"}`}>
                {d}
              </button>
            ))}
          </div>
          <p className="mt-5 h-6 text-[var(--a)]">{dir && <>$ cd {dir} <span className="text-[var(--dim)]">{["/proc", "/sys", "/dev", "/run"].includes(dir) ? "# kernel runtime filesystem, initialised at boot" : ""}</span></>}</p>
        </Section>

        <Section id="roadmap" cmd="git log --next" title="Roadmap">
          <div className="space-y-3">
            {distro.roadmap.map((r, i) => (
              <Card key={i} className="flex items-center gap-4 p-4">
                <span className={`w-12 text-sm font-bold ${r.done ? "text-[var(--g)]" : "text-[var(--a)]"}`}>{r.done ? "[x]" : "[ ]"} {r.t}</span>
                <span>{r.d}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="download" cmd="wget sector311-v1.0.iso" title="Download">
          <div className="border border-[var(--a)]/60 bg-[var(--a)]/5 p-5 text-sm">
            <p className="font-bold text-[var(--a)]">⚠ DEVELOPMENT BUILD</p>
            <ul className="mt-2 space-y-1 text-[var(--fg)]/90">
              <li>• Test inside <b>VirtualBox</b> only.</li>
              <li>• USB boot is experimental — do <b>not</b> flash to a USB drive.</li>
              <li>• Do <b>not</b> run on physical hardware.</li>
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href={distro.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn text-lg"><span>↓ SECTOR #311 ISO v1.0</span></a>
            <span className="text-sm text-[var(--dim)]">995 MB · UEFI + BIOS · Google Drive</span>
          </div>
        </Section>
      </main>

      <footer className="relative z-10 border-t border-[var(--line)] px-5 py-8 text-center text-xs text-[var(--dim)]">
        <Scramble text="SECTOR #311 — built from scratch" /> · Dept. of CSE (Cybersecurity), Sri Eshwar College of Engineering
      </footer>

      <AnimatePresence>
        {help && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setHelp(false)}
            className="fixed inset-0 z-[97] flex items-center justify-center bg-black/80 p-5">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }} className="w-full max-w-sm border border-[var(--g)] bg-black p-6 text-sm shadow-[0_0_40px_rgba(57,255,136,.3)]">
              <p className="mb-3 font-bold text-[var(--g)]">keybindings</p>
              {[["1–6", "jump to section"], ["j / k", "scroll down / up"], ["g / G", "top / bottom"], ["/", "focus terminal"], ["?", "toggle this help"], ["Esc", "close"]].map(([k, d]) => (
                <p key={k} className="flex justify-between py-0.5"><kbd className="text-[var(--a)]">{k}</kbd><span className="text-[var(--dim)]">{d}</span></p>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
