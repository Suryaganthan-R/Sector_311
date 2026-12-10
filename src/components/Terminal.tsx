"use client";

import { useEffect, useRef, useState } from "react";
import { distro } from "@/config/distribution";

type Line = { c?: string; o: string };

const OS_RELEASE = `NAME="SECTOR #311"
VERSION="1.0"
ID=sector311
PRETTY_NAME="SECTOR #311 (LFS)"`;

const NEOFETCH = `root@sector311
--------------
OS:      SECTOR #311 v1.0
Base:    Linux From Scratch
Shell:   bash
Init:    systemd
RootFS:  SquashFS (ro)
Mode:    live, running in RAM
Boot:    UEFI / legacy BIOS
ISO:     995 MB`;

const CMDS: Record<string, (a: string) => string> = {
  help: () => "commands: neofetch  uname  cat /etc/os-release  ls /  roadmap  safety  download  clear",
  neofetch: () => NEOFETCH,
  uname: () => "Linux sector311 x86_64 GNU/Linux",
  "cat /etc/os-release": () => OS_RELEASE,
  ls: () => distro.dirs.slice(1).map((d) => d.slice(1)).join("  "),
  "ls /": () => distro.dirs.slice(1).map((d) => d.slice(1)).join("  "),
  whoami: () => "root",
  pwd: () => "/root",
  roadmap: () => distro.roadmap.map((r) => `[${r.done ? "x" : " "}] ${r.d}`).join("\n"),
  safety: () => "VirtualBox only. Do NOT flash to USB or run on real hardware.",
  download: () => { setTimeout(() => document.getElementById("download")?.scrollIntoView({ behavior: "smooth" }), 300); return "scrolling to /download ..."; },
  sudo: () => "root already. nice try.",
};

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([{ o: "SECTOR #311 v1.0 — type 'help'. Try neofetch." }]);
  const [v, setV] = useState("");
  const hist = useRef<string[]>([]);
  const hi = useRef(0);
  const inp = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => { box.current?.scrollTo({ top: 1e5, behavior: "smooth" }); }, [lines]);
  useEffect(() => {
    const f = () => inp.current?.focus();
    addEventListener("focus-terminal", f);
    return () => removeEventListener("focus-terminal", f);
  }, []);

  const run = (raw: string) => {
    const cmd = raw.trim().replace(/\s+/g, " ");
    if (!cmd) return setLines((l) => [...l, { c: "", o: "" }]);
    hist.current.push(cmd); hi.current = hist.current.length;
    if (cmd === "clear") return setLines([]);
    const fn = CMDS[cmd] ?? CMDS[cmd.split(" ")[0] === "sudo" ? "sudo" : ""];
    setLines((l) => [...l, { c: cmd, o: fn ? fn(cmd) : `bash: ${cmd.split(" ")[0]}: command not found` }]);
  };

  return (
    <div
      data-hot
      onClick={() => inp.current?.focus()}
      className="overflow-hidden border border-[var(--g)]/40 bg-black/80 shadow-[0_0_40px_rgba(57,255,136,.12)]"
    >
      <div className="flex items-center gap-2 border-b border-[var(--line)] px-3 py-2 text-xs text-[var(--dim)]">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-2">tty1 — bash</span>
      </div>
      <div ref={box} className="h-64 overflow-y-auto p-4 text-sm leading-relaxed">
        {lines.map((l, i) => (
          <div key={i}>
            {l.c !== undefined && <p><span className="text-[var(--g)]">root@sector311</span>:<span className="text-[var(--a)]">~</span># {l.c}</p>}
            {l.o && <pre className="whitespace-pre-wrap text-[var(--fg)]/85">{l.o}</pre>}
          </div>
        ))}
        <div className="flex">
          <span className="shrink-0"><span className="text-[var(--g)]">root@sector311</span>:<span className="text-[var(--a)]">~</span>#&nbsp;</span>
          <div className="relative flex-1">
            <span className="whitespace-pre">{v.split("").map((c, i) => <span key={i + c} className={i === v.length - 1 ? "tw" : ""}>{c}</span>)}</span>
            <span className="caret" />
            <input
              ref={inp}
              value={v}
              aria-label="terminal input"
              autoComplete="off" spellCheck={false}
              onChange={(e) => setV(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") { run(v); setV(""); }
                else if (e.key === "ArrowUp") { e.preventDefault(); hi.current = Math.max(0, hi.current - 1); setV(hist.current[hi.current] ?? ""); }
                else if (e.key === "ArrowDown") { e.preventDefault(); hi.current = Math.min(hist.current.length, hi.current + 1); setV(hist.current[hi.current] ?? ""); }
                else if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(CMDS).find((k) => v && k.startsWith(v)); if (m) setV(m); }
                else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); setLines([]); }
                e.stopPropagation();
              }}
              className="absolute inset-0 w-full bg-transparent text-transparent caret-transparent outline-none"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-[var(--line)] p-2 text-xs">
        {["neofetch", "ls /", "cat /etc/os-release", "roadmap"].map((c) => (
          <button key={c} onClick={() => { run(c); inp.current?.focus(); }} className="border border-[var(--line)] px-2 py-1 text-[var(--dim)] transition hover:-translate-y-0.5 hover:border-[var(--g)] hover:text-[var(--g)] active:scale-90">
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
