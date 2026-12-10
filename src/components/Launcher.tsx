"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export type Item = { label: string; hint: string; run: () => void };

/** rofi-style launcher. */
export function Launcher({ items, onClose }: { items: Item[]; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const list = useMemo(() => items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())), [items, q]);
  const go = (it?: Item) => { if (it) { onClose(); it.run(); } };

  return (
    <motion.div className="fixed inset-0 z-[97] flex items-start justify-center bg-black/55 p-4 pt-[16vh] backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: -30, scale: 0.94 }} animate={{ y: 0, scale: 1 }} exit={{ y: -20, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className="win w-full max-w-md !overflow-visible p-2">
        <input ref={ref} value={q} placeholder="run…" aria-label="launcher"
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
            else if (e.key === "Enter") go(list[sel]);
          }}
          className="mono w-full rounded-lg bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-[var(--sub)]" />
        <ul className="mt-2 max-h-64 overflow-auto">
          {list.map((it, i) => (
            <li key={it.label}>
              <button onMouseEnter={() => setSel(i)} onClick={() => go(it)}
                className={`flex w-full justify-between rounded-lg px-4 py-2.5 text-left text-sm transition ${i === sel ? "translate-x-1 bg-[var(--mauve)] text-[#11111b]" : ""}`}>
                <span>{it.label}</span><span className="mono opacity-60">{it.hint}</span>
              </button>
            </li>
          ))}
          {!list.length && <li className="px-4 py-3 text-sm text-[var(--sub)]">no match</li>}
        </ul>
      </motion.div>
    </motion.div>
  );
}
