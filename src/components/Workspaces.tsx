"use client";

import { useState, type ReactNode } from "react";
import { distro } from "@/config/distribution";
import { Win } from "./Win";
import { Terminal } from "./Terminal";

const G = "md:grid md:h-full md:grid-cols-12 md:grid-rows-6";

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="group flex flex-1 items-center justify-between gap-4 border-b border-white/5 py-2.5 text-sm transition hover:translate-x-1">
      <span className="text-[var(--sub)] transition group-hover:text-[var(--mauve)]">{k}</span>
      <span className="mono text-right">{v}</span>
    </div>
  );
}

function Home({ go }: { go: (n: number) => void }) {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="~/sector311" i={0} className="md:col-span-7 md:row-span-4">
        <div className="flex h-full flex-col justify-center gap-5 py-4">
          <span className="mono text-xs tracking-[.3em] text-[var(--teal)]">LINUX FROM SCRATCH · v1.0</span>
          <h1 className="grad text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">SECTOR<br />#311</h1>
          <p className="max-w-md text-[var(--sub)]">A minimal Linux built from the ground up. Boots to a TTY and runs entirely in RAM.</p>
          <div className="flex flex-wrap gap-3">
            <button className="btn pri" onClick={() => go(4)}>↓ Get the ISO</button>
            <button className="btn sec" onClick={() => go(1)}>Explore →</button>
          </div>
        </div>
      </Win>
      <Win title="tty1 — bash" i={1} accent="var(--green)" className="md:col-span-5 md:row-span-6 md:col-start-8 md:row-start-1">
        <Terminal />
      </Win>
      <Win title="status" i={2} accent="var(--peach)" className="md:col-span-7 md:row-span-2">
        <div className="flex flex-wrap gap-2 pt-1">
          {["LFS base", "Bash", "systemd", "SquashFS", "initramfs", "RAM live", "995 MB", "UEFI + BIOS"].map((c) => (
            <span key={c} className="chip mono">{c}</span>
          ))}
        </div>
        <p className="mt-4 text-xs text-[var(--sub)]">Tip: press <kbd className="mono text-[var(--mauve)]">1–5</kbd> to switch workspaces, <kbd className="mono text-[var(--mauve)]">/</kbd> to open the launcher.</p>
      </Win>
    </div>
  );
}

function System() {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="specs.conf" i={0} className="md:col-span-6 md:row-span-6">
        {distro.specs.map(([k, v]) => <Row key={k} k={k} v={v} />)}
      </Win>
      <Win title="userspace/" i={1} accent="var(--blue)" className="md:col-span-6 md:row-span-6">
        <div className="flex flex-1 flex-col gap-3 pt-1">
          {distro.userspace.map(([n, d]) => (
            <div key={n} className="group flex flex-1 flex-col justify-center rounded-xl bg-white/[.04] p-4 transition hover:-translate-y-1 hover:bg-white/[.09]">
              <p className="mono font-semibold text-[var(--blue)] transition group-hover:text-[var(--teal)]">{n}</p>
              <p className="text-sm text-[var(--sub)]">{d}</p>
            </div>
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
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="boot.pipeline" i={0} accent="var(--teal)" className="md:col-span-6 md:row-span-6">
        <ol className="relative mt-2 flex flex-1 flex-col justify-around pl-6">
          <span className="absolute bottom-3 left-[9px] top-3 w-px bg-gradient-to-b from-[var(--mauve)] to-[var(--teal)]" />
          {distro.boot.map(([t, d], i) => (
            <li key={t} className="group relative rounded-xl p-3 transition hover:translate-x-2 hover:bg-white/[.06]">
              <span className="absolute -left-[22px] top-[18px] h-3 w-3 rounded-full bg-[var(--mauve)] shadow-[0_0_12px_var(--mauve)] transition group-hover:scale-150"
                style={{ animation: `blink 2.4s ${i * 0.4}s infinite` }} />
              <p className="mono text-sm font-semibold text-[var(--teal)]">{i + 1}. {t}</p>
              <p className="text-sm text-[var(--sub)]">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-[var(--sub)]">Session changes are lost on reboot unless persistence is configured.</p>
      </Win>
      <Win title="filesystem" i={1} accent="var(--peach)" className="md:col-span-6 md:row-span-6">
        <div className="flex flex-wrap content-start gap-2 pt-1">
          {distro.dirs.map((d) => (
            <button key={d} onClick={() => setDir(d)}
              className={`chip mono !px-3 !py-1.5 active:scale-90 ${dir === d ? "!bg-[var(--mauve)] !text-[#11111b]" : ""}`}>{d}</button>
          ))}
        </div>
        <p className="mono mt-5 text-sm text-[var(--peach)]">$ cd {dir}</p>
        <p className="text-sm text-[var(--sub)]">{RT[dir] ?? (dir === "/" ? "Standard Linux hierarchy. Pick a directory." : "standard directory")}</p>
      </Win>
    </div>
  );
}

function Roadmap() {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="roadmap.md" i={0} accent="var(--pink)" className="md:col-span-7 md:row-span-6">
        <div className="flex flex-1 flex-col gap-3 pt-1">
          {distro.roadmap.map((r, i) => (
            <div key={i} className="flex flex-1 items-center gap-4 rounded-xl bg-white/[.04] p-4 transition hover:translate-x-2 hover:bg-white/[.09]">
              <span className={`mono grid h-7 w-7 place-items-center rounded-lg text-xs font-bold ${r.done ? "bg-[var(--green)] text-[#11111b]" : "bg-white/10 text-[var(--peach)]"}`}>{r.done ? "✓" : i}</span>
              <span className="text-sm">{r.d}</span>
            </div>
          ))}
        </div>
      </Win>
      <Win title="hyprland.preview" i={1} accent="var(--blue)" className="md:col-span-5 md:row-span-6">
        <p className="mb-3 text-sm text-[var(--sub)]">Coming: a Wayland desktop with Hyprland.</p>
        <div className="flex h-48 gap-2 md:h-auto md:flex-1">
          <div className="tile rounded-lg bg-[var(--mauve)]/40" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="tile rounded-lg bg-[var(--blue)]/40" style={{ animationDelay: "-2s" }} />
            <div className="tile rounded-lg bg-[var(--teal)]/40" style={{ animationDelay: "-4s" }} />
          </div>
        </div>
      </Win>
    </div>
  );
}

function Get() {
  return (
    <div className={`${G} flex flex-col gap-3`}>
      <Win title="download.sh" i={0} accent="var(--mauve)" className="md:col-span-7 md:row-span-6">
        <div className="flex h-full flex-col justify-center gap-5 py-4">
          <h2 className="grad text-4xl font-extrabold sm:text-5xl">ISO v1.0</h2>
          <p className="mono text-sm text-[var(--sub)]">995 MB · UEFI + legacy BIOS · hosted on Google Drive</p>
          <a href={distro.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn pri w-fit text-base">↓ Download SECTOR #311</a>
        </div>
      </Win>
      <Win title="⚠ read-first.txt" i={1} accent="var(--yellow)" className="md:col-span-5 md:row-span-6">
        <p className="mb-3 font-semibold text-[var(--yellow)]">Development build</p>
        <ul className="flex flex-1 flex-col gap-3 text-sm">
          {["Test inside VirtualBox only.", "USB boot is experimental — do not flash to a USB drive.", "Do not run on physical hardware."].map((t) => (
            <li key={t} className="flex flex-1 items-center gap-3 rounded-xl bg-[var(--yellow)]/10 p-3 transition hover:translate-x-1"><span>⚠</span>{t}</li>
          ))}
        </ul>
      </Win>
    </div>
  );
}

export function Workspace({ n, go }: { n: number; go: (n: number) => void }): ReactNode {
  return [<Home key={0} go={go} />, <System key={1} />, <Boot key={2} />, <Roadmap key={3} />, <Get key={4} />][n];
}
