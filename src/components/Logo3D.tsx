"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Mouse-reactive 3D logo: layered parallax, orbit rings, glare, floating sparks. */
export function Logo3D() {
  const box = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0), py = useMotionValue(0); // -0.5..0.5
  const sx = useSpring(px, { stiffness: 120, damping: 14 }), sy = useSpring(py, { stiffness: 120, damping: 14 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-28, 28]);
  const rotX = useTransform(sy, [-0.5, 0.5], [24, -24]);
  const fx = useTransform(sx, [-0.5, 0.5], [-26, 26]), fy = useTransform(sy, [-0.5, 0.5], [-20, 20]);
  const bx = useTransform(sx, [-0.5, 0.5], [18, -18]), by = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const glare = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(circle at ${50 + x * 120}% ${50 + y * 120}%, rgba(190,255,170,.45), transparent 55%)`);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      px.set(Math.max(-0.5, Math.min(0.5, (e.clientX - cx) / (innerWidth * 0.9))));
      py.set(Math.max(-0.5, Math.min(0.5, (e.clientY - cy) / (innerHeight * 0.9))));
    };
    const leave = () => { px.set(0); py.set(0); };
    addEventListener("pointermove", move); document.addEventListener("pointerleave", leave);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, [px, py]);

  return (
    <div ref={box} data-hot className="logo3d relative mx-auto aspect-[4/5] w-full max-w-[380px] select-none [perspective:1000px]">
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" style={{ rotateX: rotX, rotateY: rotY }}
        initial={{ opacity: 0, scale: 0.4, rotateY: -120 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 70, damping: 12, delay: 0.3 }}
        whileTap={{ scale: 0.94 }}>
        {/* back plane: glow + orbit rings */}
        <motion.div className="absolute inset-0 [transform:translateZ(-80px)]" style={{ x: bx, y: by }}>
          <div className="l3-halo" />
          <div className="l3-ring r1" /><div className="l3-ring r2" /><div className="l3-ring r3" />
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="l3-spark" style={{ left: `${8 + ((i * 37) % 84)}%`, animationDelay: `${(i * 0.45) % 5}s`, animationDuration: `${3.5 + (i % 4)}s` }} />
          ))}
        </motion.div>
        {/* mid plane: the penguin, floating */}
        <motion.div className="absolute inset-0 [transform:translateZ(40px)]" style={{ x: fx, y: fy }}>
          <div className="l3-float h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero.png" alt="Sector 311 Tux logo" draggable={false} className="l3-img h-full w-full object-contain" />
            <motion.div className="l3-glare" style={{ background: glare }} />
            <div className="l3-scan" />
          </div>
        </motion.div>
        {/* front plane: HUD brackets */}
        <div className="pointer-events-none absolute inset-0 [transform:translateZ(110px)]">
          <span className="l3-br tl" /><span className="l3-br tr" /><span className="l3-br bl" /><span className="l3-br brr" />
        </div>
      </motion.div>
      <div className="l3-shadow" />
    </div>
  );
}
