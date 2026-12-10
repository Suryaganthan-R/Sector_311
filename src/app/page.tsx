"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { distro } from "@/config/distribution";
import { Fx } from "@/components/Fx";
import { Launcher, type Item } from "@/components/Launcher";
import { Workspace } from "@/components/Workspaces";

const slide = {
  in: (d: number) => ({ opacity: 0, x: 80 * d, filter: "blur(8px)" }),
  mid: { opacity: 1, x: 0, filter: "blur(0px)" },
  out: (d: number) => ({ opacity: 0, x: -80 * d, filter: "blur(8px)" }),
};
const NAMES = ["home", "system", "boot", "roadmap", "get"];

export default function Page() {
  const [ws, setWs] = useState(0);
  const [dir, setDir] = useState(1);
  const [launch, setLaunch] = useState(false);
  const [up, setUp] = useState(0);
  const [ram, setRam] = useState(42);

  const go = useCallback((n: number) => {
    setWs((cur) => { const t = Math.max(0, Math.min(4, n)); setDir(t >= cur ? 1 : -1); return t; });
  }, []);

  useEffect(() => {
    const t = setInterval(() => { setUp((u) => u + 1); setRam(38 + Math.round(Math.random() * 14)); }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[1-5]$/.test(e.key)) go(+e.key - 1);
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
          <span className="grad mr-2 font-bold">311</span>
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

      <main className="relative z-10 h-full overflow-y-auto px-3 pb-3 pt-16 md:overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={ws} className="h-full"
            custom={dir} variants={slide} initial="in" animate="mid" exit="out"
            transition={{ duration: 0.28 }}>
            <Workspace n={ws} go={go} />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mono pointer-events-none fixed bottom-3 right-4 z-40 hidden text-[11px] text-[var(--sub)] md:block">
        Dept. of CSE (Cybersecurity) · Sri Eshwar College of Engineering
      </footer>

      <AnimatePresence>{launch && <Launcher items={items} onClose={() => setLaunch(false)} />}</AnimatePresence>
    </>
  );
}
