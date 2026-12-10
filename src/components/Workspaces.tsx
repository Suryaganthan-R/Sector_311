"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { distro } from "@/config/distribution";
import { Win } from "./Win";
import { Terminal } from "./Terminal";
import { Logo3D } from "./Logo3D";
import { Counter, Magnetic, Scramble, Typewriter } from "./ui";

const G = "md:grid md:h-full md:grid-cols-12 md:grid-rows-6";
const PHRASES = ["Built from scratch.", "Boots straight to a TTY.", "Runs entirely in RAM.", "No install needed.", "Minimal by design."];

function Row({ k, v, i }: { k: string; v: string; i: number }) {
  return (
    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.07 }}
      className="group flex flex-1 items-center justify-between gap-4 border-b border-white/5 text-sm transition hover:translate-x-2 hover:bg-white/[.04]">
      <span className="text-[var(--sub)] transition group-hover:text-[var(--mauve)]">{k}</span>
      <span className="mono text-right"><Scramble text={v} /></span>
    </motion.div>
  );
}

function Home({ go }: { go: (n: number) => void }) {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="~/sector311" i={0} className="md:col-span-7 md:row-span-4">
        <div className="grid h-full items-center gap-4 py-2 lg:grid-cols-[1.1fr_.9fr]">
          <div className="flex flex-col justify-center gap-4">
          <span className="mono text-xs tracking-[.3em] text-[var(--teal)]">LINUX FROM SCRATCH · v1.0</span>
          <h1 className="grad glitch text-5xl font-extrabold leading-[.95] tracking-tight sm:text-7xl lg:text-6xl xl:text-8xl" data-t={"SECTOR\n#311"}>
            <Scramble auto text={"SECTOR\n#311"} />
          </h1>
          <p className="mono h-6 text-base text-[var(--mauve)]"><Typewriter phrases={PHRASES} /></p>
          <div className="mt-2 flex flex-wrap gap-4">
            <Magnetic><button className="btn pri pulse-ring" onClick={() => go(3)}>↓ Get the ISO</button></Magnetic>
            <Magnetic><button className="btn sec" onClick={() => go(1)}>Explore →</button></Magnetic>
          </div>
          </div>
          <div className="hidden min-h-0 lg:block"><Logo3D /></div>
        </div>
      </Win>
      <Win title="tty1 — bash" i={1} accent="var(--green)" className="md:col-span-5 md:col-start-8 md:row-span-6 md:row-start-1">
        <Terminal />
      </Win>
      <Win title="stats" i={2} accent="var(--peach)" className="md:col-span-7 md:row-span-2">
        <div className="grid flex-1 grid-cols-3 gap-3 pt-1">
          {[[995, " MB", "ISO size"], [2, "", "boot modes"], [5, "", "core components"]].map(([n, s, l], i) => (
            <div key={l as string} className="bob flex flex-col justify-center rounded-xl bg-white/[.05] px-4 transition hover:bg-white/[.12]" style={{ animationDelay: `${i * 0.5}s` }}>
              <p className="grad text-3xl font-extrabold sm:text-4xl"><Counter to={n as number} suffix={s as string} /></p>
              <p className="mono text-[11px] text-[var(--sub)]">{l}</p>
            </div>
          ))}
        </div>
      </Win>
    </div>
  );
}

function System() {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="specs.conf" i={0} className="md:col-span-6 md:row-span-6">
        {distro.specs.map(([k, v], i) => <Row key={k} k={k} v={v} i={i} />)}
      </Win>
      <Win title="userspace/" i={1} accent="var(--blue)" className="md:col-span-6 md:row-span-6">
        <div className="flex flex-1 flex-col gap-3 pt-1">
          {distro.userspace.map(([n, d], i) => (
            <motion.div key={n} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
              whileHover={{ scale: 1.03, x: -6 }} whileTap={{ scale: 0.97 }}
              className="group relative flex flex-1 flex-col justify-center overflow-hidden rounded-xl bg-white/[.04] p-4 hover:bg-white/[.1]">
              <span className="absolute inset-y-0 left-0 w-1 bg-[var(--blue)] transition-all group-hover:w-full group-hover:opacity-10" />
              <p className="mono font-semibold text-[var(--blue)] transition group-hover:text-[var(--teal)]"><Scramble text={n} /></p>
              <p className="text-sm text-[var(--sub)]">{d}</p>
            </motion.div>
          ))}
          <p className="text-xs text-[var(--sub)]">Intentionally minimal. More in later builds.</p>
        </div>
      </Win>
    </div>
  );
}

const RT: Record<string, string> = {
  "/proc": "process & kernel info (runtime fs)", "/sys": "kernel device model (runtime fs)",
  "/dev": "device nodes (runtime fs)", "/run": "volatile runtime data (runtime fs)",
};

function Boot() {
  const [dir, setDir] = useState("/");
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % distro.boot.length), 1100);
    return () => clearInterval(t);
  }, []);
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="boot.pipeline" i={0} accent="var(--teal)" className="md:col-span-6 md:row-span-6">
        <ol className="relative mt-2 flex flex-1 flex-col justify-around pl-7">
          <span className="absolute bottom-3 left-[9px] top-3 w-px bg-gradient-to-b from-[var(--mauve)] to-[var(--teal)]">
            <span className="packet" style={{ left: -4 }} />
          </span>
          {distro.boot.map(([t, d], i) => (
            <motion.li key={t} onMouseEnter={() => setStep(i)} animate={{ scale: step === i ? 1.04 : 1, x: step === i ? 10 : 0 }}
              className={`relative rounded-xl p-3 transition-colors ${step === i ? "bg-[var(--mauve)]/15" : ""}`}>
              <span className={`absolute -left-[26px] top-[18px] h-3 w-3 rounded-full transition-all ${step === i ? "scale-150 bg-[var(--teal)] shadow-[0_0_16px_var(--teal)]" : "bg-[var(--mauve)]/60"}`} />
              <p className="mono text-sm font-semibold text-[var(--teal)]">{i + 1}. {t}</p>
              <p className="text-sm text-[var(--sub)]">{d}</p>
            </motion.li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-[var(--sub)]">Session changes are lost on reboot unless persistence is configured.</p>
      </Win>
      <Win title="filesystem" i={1} accent="var(--peach)" className="md:col-span-6 md:row-span-6">
        <div className="flex flex-wrap content-start gap-2 pt-1">
          {distro.dirs.map((d, i) => (
            <motion.button key={d} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.03, type: "spring" }}
              whileHover={{ y: -4, rotate: -3 }} whileTap={{ scale: 0.85 }} onClick={() => setDir(d)}
              className={`chip mono !px-3 !py-1.5 ${dir === d ? "!bg-[var(--mauve)] !text-[#11111b]" : ""}`}>{d}</motion.button>
          ))}
        </div>
        <p className="mono mt-6 text-lg text-[var(--peach)]"><Scramble key={dir} auto text={`$ cd ${dir}`} /></p>
        <p className="text-sm text-[var(--sub)]">{RT[dir] ?? (dir === "/" ? "Standard Linux hierarchy. Pick a directory." : "standard directory")}</p>
      </Win>
    </div>
  );
}

function Get() {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="download.sh" i={0} accent="var(--mauve)" className="md:col-span-7 md:row-span-6">
        <div className="flex h-full flex-col justify-center gap-6 py-4">
          <h2 className="grad glitch text-5xl font-extrabold sm:text-7xl" data-t="ISO v1.0">ISO v1.0</h2>
          <p className="mono text-sm text-[var(--sub)]">995 MB · UEFI + legacy BIOS · hosted on Google Drive</p>
          <Magnetic>
            <a href={distro.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn pri pulse-ring text-base">
              <span className="bob">↓</span> Download SECTOR #311
            </a>
          </Magnetic>
        </div>
      </Win>
      <Win title="⚠ read-first.txt" i={1} accent="var(--yellow)" className="md:col-span-5 md:row-span-6">
        <div className="hazard -mx-5 mb-3 h-3" />
        <p className="mb-3 font-semibold text-[var(--yellow)]">Development build</p>
        <ul className="flex flex-1 flex-col gap-3 text-sm">
          {["Test inside VirtualBox only.", "USB boot is experimental — do not flash to a USB drive.", "Do not run on physical hardware."].map((t, i) => (
            <motion.li key={t} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15 }}
              whileHover={{ x: -6, scale: 1.02 }}
              className="flex flex-1 items-center gap-3 rounded-xl bg-[var(--yellow)]/10 p-3"><span className="bob">⚠</span>{t}</motion.li>
          ))}
        </ul>
      </Win>
    </div>
  );
}

export function Workspace({ n, go }: { n: number; go: (n: number) => void }): ReactNode {
  return [<Home key={0} go={go} />, <System key={1} />, <Boot key={2} />, <Get key={3} />][n];
}
