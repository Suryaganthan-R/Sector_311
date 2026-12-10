"use client";

import { useState, type ReactNode } from "react";
import { motion, useDragControls } from "framer-motion";

/** A tiled window: drag by titlebar (springs back to its tile), red=close, green=maximize. */
export function Win({ title, children, className = "", i = 0, accent = "var(--mauve)" }:
  { title: string; children: ReactNode; className?: string; i?: number; accent?: string }) {
  const drag = useDragControls();
  const [open, setOpen] = useState(true);
  const [max, setMax] = useState(false);
  if (!open) return null;
  return (
    <motion.div
      drag dragControls={drag} dragListener={false} dragSnapToOrigin dragElastic={0.25}
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: i * 0.08 }}
      whileDrag={{ scale: 1.03, zIndex: 60, boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}
      className={`win ${max ? "!fixed inset-3 top-14 z-[55]" : ""} ${className}`}
    >
      <div className="titlebar" onPointerDown={(e) => drag.start(e)}>
        <button aria-label="close" className="dot bg-[var(--red)]" onPointerDown={(e) => e.stopPropagation()} onClick={() => setOpen(false)} />
        <button aria-label="minimize" className="dot bg-[var(--yellow)]" onPointerDown={(e) => e.stopPropagation()} />
        <button aria-label="maximize" className="dot bg-[var(--green)]" onPointerDown={(e) => e.stopPropagation()} onClick={() => setMax((m) => !m)} />
        <span className="mono ml-2 truncate" style={{ color: accent }}>{title}</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pb-5">{children}</div>
    </motion.div>
  );
}
