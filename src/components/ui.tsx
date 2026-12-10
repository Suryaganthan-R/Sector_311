"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";

const CH = "!<>-_\\/[]{}=+*^?#01ABCDEF";

/** Decrypting text: scrambles on hover, and optionally once on mount. */
export function Scramble({ text, auto = false, className = "" }: { text: string; auto?: boolean; className?: string }) {
  const [out, setOut] = useState(text);
  const t = useRef<ReturnType<typeof setInterval> | null>(null);
  const run = () => {
    let i = 0;
    if (t.current) clearInterval(t.current);
    t.current = setInterval(() => {
      setOut(text.split("").map((c, n) => (n < i || c === " " || c === "\n" ? c : CH[(Math.random() * CH.length) | 0])).join(""));
      if (i++ >= text.length) { clearInterval(t.current!); setOut(text); }
    }, 35);
  };
  useEffect(() => { if (auto) { const d = setTimeout(run, 300); return () => clearTimeout(d); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { if (t.current) clearInterval(t.current); }, []);
  return <span className={className} onMouseEnter={run} style={{ whiteSpace: "pre-line" }}>{out}</span>;
}

/** Types and deletes a list of phrases forever. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    let p = 0, i = 0, del = false, to: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = phrases[p];
      i += del ? -1 : 1;
      setTxt(w.slice(0, i));
      let d = del ? 30 : 70;
      if (!del && i === w.length) { del = true; d = 1600; }
      else if (del && i === 0) { del = false; p = (p + 1) % phrases.length; d = 350; }
      to = setTimeout(tick, d);
    };
    to = setTimeout(tick, 800);
    return () => clearTimeout(to);
  }, [phrases]);
  return <span>{txt}<span className="caret" /></span>;
}

/** Counts up when scrolled into view. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const a = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => a.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

/** Element that is pulled toward the cursor. */
export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 });
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: "inline-block" }}
      onPointerMove={(e) => { const b = ref.current!.getBoundingClientRect(); x.set((e.clientX - b.left - b.width / 2) * 0.35); y.set((e.clientY - b.top - b.height / 2) * 0.35); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}
