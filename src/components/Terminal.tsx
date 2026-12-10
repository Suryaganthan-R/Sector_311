"use client";

import { useEffect, useRef, useState } from "react";
import { distro } from "@/config/distribution";

type L = { c: string; o: string };

const NEOFETCH = `      ___        root@sector311
     /   \\       ---------------
    | 311 |      OS      SECTOR #311 v1.0
     \\___/       Base    Linux From Scratch
                 Shell   bash
                 Init    systemd
                 RootFS  SquashFS (ro)
                 Mode    live · RAM
                 Boot    UEFI / BIOS
                 ISO     995 MB`;

const dirs = distro.dirs.slice(1).map((d) => d.slice(1)).join("  ");
const CMDS: Record<string, string> = {
  help: "neofetch  uname -a  cat /etc/os-release  ls /  roadmap  safety  clear",
  neofetch: NEOFETCH,
  "uname -a": "Linux sector311 x86_64 GNU/Linux",
  "cat /etc/os-release": 'NAME="SECTOR #311"\nVERSION="1.0"\nID=sector311',
  "ls /": dirs,
  ls: dirs,
  whoami: "root",
  roadmap: distro.roadmap.map((r) => `[${r.done ? "x" : " "}] ${r.d}`).join("\n"),
  safety: "VirtualBox only. Never flash to USB or run on real hardware.",
};

export function Terminal() {
  const [lines, setLines] = useState<L[]>([{ c: "neofetch", o: NEOFETCH }]);
  const [v, setV] = useState("");
  const inp = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const hist = useRef<string[]>([]);
  const hi = useRef(0);

  useEffect(() => { end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [lines]);
  useEffect(() => {
    const f = () => inp.current?.focus();
    addEventListener("focus-terminal", f);
    return () => removeEventListener("focus-terminal", f);
  }, []);

  const run = (raw: string) => {
    const c = raw.trim().replace(/\s+/g, " ");
    if (!c) return;
    hist.current.push(c); hi.current = hist.current.length;
    if (c === "clear") return setLines([]);
    setLines((l) => [...l, { c, o: CMDS[c] ?? `bash: ${c.split(" ")[0]}: command not found` }]);
  };

  return (
    <div className="mono text-[13px] leading-relaxed" onClick={() => inp.current?.focus()} data-hot>
      {lines.map((l, i) => (
        <div key={i}>
          <p><span className="text-[var(--green)]">❯</span> <span className="text-[var(--blue)]">{l.c}</span></p>
          <pre className="whitespace-pre-wrap text-[var(--sub)]">{l.o}</pre>
        </div>
      ))}
      <div className="relative flex">
        <span className="text-[var(--green)]">❯&nbsp;</span>
        <span className="whitespace-pre">{v.split("").map((c, i) => <span key={i + c} className={i === v.length - 1 ? "pop" : ""}>{c}</span>)}</span>
        <span className="caret" />
        <input
          ref={inp} value={v} aria-label="terminal" autoComplete="off" spellCheck={false}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { run(v); setV(""); }
            else if (e.key === "Tab") { e.preventDefault(); const m = Object.keys(CMDS).find((k) => v && k.startsWith(v)); if (m) setV(m); }
            else if (e.key === "ArrowUp") { e.preventDefault(); hi.current = Math.max(0, hi.current - 1); setV(hist.current[hi.current] ?? ""); }
            else if (e.key === "ArrowDown") { e.preventDefault(); hi.current = Math.min(hist.current.length, hi.current + 1); setV(hist.current[hi.current] ?? ""); }
          }}
          className="absolute inset-0 w-full bg-transparent text-transparent caret-transparent outline-none"
        />
      </div>
      <div ref={end} />
      <div className="mt-3 flex flex-wrap gap-2">
        {["neofetch", "ls /", "roadmap", "help"].map((c) => (
          <button key={c} className="chip" onClick={() => { run(c); inp.current?.focus(); }}>{c}</button>
        ))}
      </div>
    </div>
  );
}
