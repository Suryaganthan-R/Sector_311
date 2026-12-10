"use client";

import { useState, type ReactNode } from "react";
import { motion, useDragControls, useMotionValue, useSpring } from "framer-motion";

/** Tiled window: 3D tilt toward cursor, drag by titlebar (springs back), red=close, green=maximize. */
export function Win({ title, children, className = "", i = 0, accent = "var(--mauve)" }:
  { title: string; children: ReactNode; className?: string; i?: number; accent?: string }) {
  const drag = useDragControls();
  const [open, setOpen] = useState(true);
  const [max, setMax] = useState(false);
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  if (!open) return null;
  return (
    <motion.div
      drag dragControls={drag} dragListener={false} dragSnapToOrigin dragElastic={0.25}
      initial={{ opacity: 0, scale: 0.7, y: 60, rotateX: -25 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.1 + i * 0.12 }}
      whileDrag={{ scale: 1.04, zIndex: 60, boxShadow: "0 30px 80px rgba(0,0,0,.6)" }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - b.left) / b.width - 0.5) * 3);
        rx.set((0.5 - (e.clientY - b.top) / b.height) * 3);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className={`win ${max ? "!fixed inset-3 top-14 z-[55]" : ""} ${className}`}
    >
      <div className="titlebar" onPointerDown={(e) => drag.start(e)}>
        <button aria-label="close" className="dot bg-[var(--red)]" onPointerDown={(e) => e.stopPropagation()} onClick={() => setOpen(false)} />
        <button aria-label="minimize" className="dot bg-[var(--yellow)]" onPointerDown={(e) => e.stopPropagation()} />
        <button aria-label="maximize" className="dot bg-[var(--green)]" onPointerDown={(e) => e.stopPropagation()} onClick={() => setMax((m) => !m)} />
        <span className="mono ml-2 truncate" style={{ color: accent }}>{title}</span>
        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--green)]" style={{ animation: "blink 1.6s infinite" }} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-auto px-5 pb-5">{children}</div>
    </motion.div>
  );
}
