"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { distro } from "@/config/distribution";
import { Fx } from "@/components/Fx";
import { Launcher, type Item } from "@/components/Launcher";
import { Scramble } from "@/components/ui";
import { Workspace } from "@/components/Workspaces";

const slide = {
  in: (d: number) => ({ opacity: 0, x: 80 * d }),
  mid: { opacity: 1, x: 0 },
  out: (d: number) => ({ opacity: 0, x: -80 * d }),
};
const NAMES = ["home", "system", "boot", "get"];

export default function Page() {
  const [ws, setWs] = useState(0);
  const [dir, setDir] = useState(1);
  const [launch, setLaunch] = useState(false);
  const [up, setUp] = useState(0);
  const [intro, setIntro] = useState(true);
  const [ram, setRam] = useState(42);

  const go = useCallback((n: number) => {
    setWs((cur) => { const t = Math.max(0, Math.min(3, n)); setDir(t >= cur ? 1 : -1); return t; });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 1900);
    const skip = () => setIntro(false);
    addEventListener("keydown", skip); addEventListener("pointerdown", skip);
    return () => { clearTimeout(t); removeEventListener("keydown", skip); removeEventListener("pointerdown", skip); };
  }, []);

  useEffect(() => {
    const t = setInterval(() => { setUp((u) => u + 1); setRam(38 + Math.round(Math.random() * 14)); }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key)) go(+e.key - 1);
      else if (e.key === "ArrowRight" || e.key === "l") go(ws + 1);
      else if (e.key === "ArrowLeft" || e.key === "h") go(ws - 1);
      else if (e.key === "/" || e.key === " ") { e.preventDefault(); setLaunch(true); }
      else if (e.key === "t") { go(0); setTimeout(() => dispatchEvent(new Event("focus-terminal")), 500); }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [go, ws]);

  const items: Item[] = [
    ...NAMES.map((n, i) => ({ label: `Workspace ${i + 1}: ${n}`, hint: String(i + 1), run: () => go(i) })),
    { label: "Open terminal", hint: "t", run: () => { go(0); setTimeout(() => dispatchEvent(new Event("focus-terminal")), 500); } },
    { label: "Download ISO v1.0", hint: "drive", run: () => window.open(distro.downloadUrl, "_blank", "noopener") },
  ];
  const mm = String(Math.floor(up / 60)).padStart(2, "0"), ss = String(up % 60).padStart(2, "0");

  return (
    <>
      <Fx />
      <header className="mono fixed inset-x-3 top-3 z-50 flex h-10 items-center justify-between rounded-xl border border-white/10 bg-[#14141f]/80 px-3 text-xs backdrop-blur-xl">
        <div className="flex items-center gap-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.png" alt="311" className="logo-mini mr-2 h-6 w-6 rounded-md" data-hot />
          {NAMES.map((n, i) => (
            <button key={n} onClick={() => go(i)} aria-label={`workspace ${i + 1} ${n}`}
              className="relative grid h-7 min-w-7 place-items-center rounded-lg px-2 transition hover:bg-white/10 active:scale-90">
              {ws === i && <motion.span layoutId="pill" className="absolute inset-0 rounded-lg bg-[var(--mauve)]" transition={{ type: "spring", stiffness: 420, damping: 30 }} />}
              <motion.span key={ws === i ? "a" : "b"} initial={ws === i ? { scale: 1.5 } : false} animate={{ scale: 1 }}
                className={`relative ${ws === i ? "font-bold text-[#11111b]" : "text-[var(--sub)]"}`}>
                {i + 1}<span className="hidden sm:inline"> {n}</span>
              </motion.span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-[var(--sub)]">
          <button onClick={() => setLaunch(true)} className="hidden rounded-lg bg-white/5 px-2 py-1 transition hover:bg-white/10 active:scale-90 sm:block">/ launcher</button>
          <span className="hidden items-center gap-2 sm:flex">RAM
            <span className="h-1.5 w-16 overflow-hidden rounded bg-white/10"><motion.span className="block h-full bg-[var(--teal)]" animate={{ width: `${ram}%` }} /></span>
          </span>
          <span>up {mm}:{ss}</span>
        </div>
      </header>

      <main className="relative z-10 h-full overflow-y-auto px-3 pb-14 pt-16 md:overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={ws} className="h-full"
            custom={dir} variants={slide} initial="in" animate="mid" exit="out"
            transition={{ duration: 0.28 }}>
            <Workspace n={ws} go={go} />
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="mono fixed inset-x-3 bottom-3 z-40 h-8 overflow-hidden rounded-lg border border-white/10 bg-[#14141f]/80 text-[11px] text-[var(--sub)] backdrop-blur-xl">
        <div className="marquee h-full items-center">
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0 items-center gap-6 pr-6">
              {["LINUX FROM SCRATCH", "SQUASHFS", "INITRAMFS", "RUNS IN RAM", "UEFI + BIOS", "BASH", "SYSTEMD", "DEPT. OF CSE (CYBERSECURITY)", "SRI ESHWAR COLLEGE OF ENGINEERING"].map((t) => (
                <span key={t} className="whitespace-nowrap"><span className="mr-6 text-[var(--mauve)]">✦</span>{t}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence>{intro && (
        <motion.div key="intro" className="fixed inset-0 z-[98] grid place-items-center bg-[#0e0e17]"
          exit={{ clipPath: "circle(0% at 50% 50%)" }} initial={{ clipPath: "circle(150% at 50% 50%)" }} transition={{ duration: 0.7, ease: "easeInOut" }}>
          <div className="text-center">
            <motion.img src="/icon.png" alt="" className="mx-auto mb-5 h-28 w-28 rounded-3xl" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 120, damping: 10 }} style={{ filter: "drop-shadow(0 0 30px #5eff3c)" }} />
            <h1 className="grad mono text-5xl font-extrabold sm:text-7xl"><Scramble auto text="SECTOR #311" /></h1>
            <div className="mx-auto mt-6 h-1 w-64 overflow-hidden rounded bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-[var(--mauve)] to-[var(--teal)]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.6, ease: "easeInOut" }} />
            </div>
            <p className="mono mt-4 text-xs text-[var(--sub)]">booting… press any key to skip</p>
          </div>
        </motion.div>
      )}</AnimatePresence>
      <AnimatePresence>{launch && <Launcher items={items} onClose={() => setLaunch(false)} />}</AnimatePresence>
    </>
  );
}
