"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

const CH = "!<>-_\\/[]{}=+*^?#01";

/** Text that scrambles on hover like a decrypting terminal. */
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const t = useRef<ReturnType<typeof setInterval> | null>(null);
  const run = () => {
    let i = 0;
    if (t.current) clearInterval(t.current);
    t.current = setInterval(() => {
      setOut(text.split("").map((c, n) => (n < i || c === " " ? c : CH[(Math.random() * CH.length) | 0])).join(""));
      if (i++ >= text.length) { clearInterval(t.current!); setOut(text); }
    }, 28);
  };
  return <span className={className} onMouseEnter={run} onFocus={run}>{out}</span>;
}

/** 3D tilt + spotlight card. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`card ${className}`}
      onPointerMove={(e) => {
        const el = ref.current!, b = el.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
        el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
      }}
      onPointerLeave={() => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); }}
    >
      {children}
    </div>
  );
}

export function Section({ id, cmd, title, children }: { id: string; cmd: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative z-10 mx-auto max-w-5xl px-5 py-24 scroll-mt-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="text-sm text-[var(--dim)]"><span className="text-[var(--g)]">root@sector311</span>:~# {cmd}</p>
        <h2 className="glow mb-10 mt-2 text-3xl font-bold text-[var(--g)] sm:text-4xl">
          <Scramble text={title} />
        </h2>
        {children}
      </motion.div>
    </section>
  );
}
