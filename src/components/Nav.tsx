"use client";

import { useEffect, useState } from "react";
import { Scramble } from "./ui";

export const SECTIONS = [
  ["system", "system"],
  ["boot", "boot"],
  ["userspace", "userspace"],
  ["filesystem", "fs"],
  ["roadmap", "roadmap"],
  ["download", "download"],
] as const;

export function Nav() {
  const [active, setActive] = useState("");
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(scrollY / (h.scrollHeight - innerHeight || 1));
      let cur = "";
      for (const [id] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id;
      }
      setActive(cur);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-black/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-2 text-xs sm:text-sm">
        <a href="#top" className="font-bold text-[var(--g)] glow">[311]</a>
        <nav className="flex flex-1 gap-1 overflow-x-auto">
          {SECTIONS.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              className={`whitespace-nowrap px-2 py-1 transition-all hover:-translate-y-0.5 hover:bg-[var(--g)] hover:text-black ${
                active === id ? "bg-[var(--g)] text-black" : "text-[var(--dim)]"
              }`}
            >
              {i + 1}:<Scramble text={label} />
            </a>
          ))}
        </nav>
        <span className="hidden text-[var(--dim)] sm:block">press <kbd className="text-[var(--a)]">?</kbd></span>
      </div>
      <div className="h-px bg-[var(--g)] shadow-[0_0_8px_var(--g)]" style={{ width: `${p * 100}%` }} />
    </header>
  );
}
