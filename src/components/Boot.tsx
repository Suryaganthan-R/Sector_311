"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINES = [
  "SECTOR #311 bootloader v1.0",
  "Loading vmlinuz ............ ",
  "Unpacking initramfs ........ ",
  "Mounting SquashFS root ..... ",
  "Copying system to RAM ...... ",
  "Starting systemd ........... ",
  "Reached target Multi-User System.",
];

export function Boot({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => v + 1), 260);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (n > LINES.length + 1) onDone();
  }, [n, onDone]);
  useEffect(() => {
    const skip = () => onDone();
    addEventListener("keydown", skip);
    addEventListener("pointerdown", skip);
    return () => { removeEventListener("keydown", skip); removeEventListener("pointerdown", skip); };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[98] bg-black p-6 text-sm sm:p-12"
      exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
      transition={{ duration: 0.45 }}
    >
      {LINES.slice(0, n).map((l, i) => (
        <p key={i} className="text-[var(--fg)]">
          {i > 0 && i < LINES.length - 1 && <span className="text-[var(--g)]">[  OK  ] </span>}
          {l}
        </p>
      ))}
      <p className="caret mt-2" />
      <p className="absolute bottom-6 text-xs text-[var(--dim)]">press any key to skip</p>
    </motion.div>
  );
}
