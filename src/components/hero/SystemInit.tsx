"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const initSteps = [
  "SECTOR #311",
  "SYSTEM INITIALIZATION",
  "",
  "BOOTSTRAPPING ENVIRONMENT...",
  "INITIALIZING INITRAMFS...",
  "MOUNTING LIVE FILESYSTEM...",
  "ENTERING TTY SESSION...",
  "",
  "SYSTEM READY.",
];

export function SystemInit({ onComplete }: { onComplete: () => void }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor((prev) => !prev), 530);

    const typeLine = async () => {
      for (let i = 0; i < initSteps.length; i++) {
        setCurrentLine(i + 1);
        await new Promise((resolve) => setTimeout(resolve, i === 0 ? 800 : i === 1 ? 600 : 300));
      }
      await new Promise((resolve) => setTimeout(resolve, 800));
      setCompleted(true);
      onComplete();
    };

    const timer = setTimeout(typeLine, 500);

    return () => {
      clearInterval(cursorInterval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  if (completed) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary"
      initial={{ opacity: 1 }}
      animate={{ opacity: completed ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="font-mono text-text-primary text-center px-6">
        <AnimatePresence mode="wait">
          {initSteps.slice(0, currentLine).map((line, index) => (
            <motion.div
              key={index}
              className={`mb-2 ${index === 0 ? "font-display text-4xl md:text-6xl font-bold" : index === 1 ? "text-lg md:text-xl text-accent-primary tracking-widest" : line === "" ? "h-4" : "text-base"}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {line}
              {index === currentLine - 1 && line !== "" && (
                <span className={`ml-1 ${showCursor ? "opacity-100" : "opacity-0"}`} style={{ transition: "opacity 0.1s" }}>
                  █
                </span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}