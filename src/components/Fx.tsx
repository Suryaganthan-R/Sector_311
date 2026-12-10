"use client";

import { useEffect, useRef, useState } from "react";

type P = { x: number; y: number; vx: number; vy: number; life?: number };

/** Particle-network wallpaper, cursor, click ripples + bursts, on-screen keys. */
export function Fx() {
  const cv = useRef<HTMLCanvasElement>(null);
  const cur = useRef<HTMLDivElement>(null);
  const [keys, setKeys] = useState<{ id: number; k: string }[]>([]);
  const [rip, setRip] = useState<{ id: number; x: number; y: number }[]>([]);
  const n = useRef(0);

  useEffect(() => {
    const c = cv.current!, ctx = c.getContext("2d")!;
    const root = document.documentElement.style;
    let W = 0, H = 0, raf = 0;
    const m = { x: -999, y: -999, cx: 0, cy: 0 };
    let nodes: P[] = [];
    const sparks: P[] = [];
    const resize = () => {
      W = c.width = innerWidth; H = c.height = innerHeight;
      const count = Math.min(110, Math.floor((W * H) / 14000));
      nodes = Array.from({ length: count }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5 }));
    };
    resize();

    const move = (e: PointerEvent) => {
      m.x = e.clientX; m.y = e.clientY;
      root.setProperty("--mx", m.x + "px"); root.setProperty("--my", m.y + "px");
      cur.current?.classList.toggle("hot", !!(e.target as HTMLElement).closest("a,button,input,.titlebar,[data-hot]"));
    };
    const down = (e: PointerEvent) => {
      const id = ++n.current;
      setRip((p) => [...p.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setRip((p) => p.filter((q) => q.id !== id)), 700);
      cur.current?.classList.add("press");
      for (let i = 0; i < 18; i++) {
        const a = Math.random() * 6.28, s = 1 + Math.random() * 4;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 });
      }
    };
    const up = () => cur.current?.classList.remove("press");
    const key = (e: KeyboardEvent) => {
      if (["Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
      const l = e.key === " " ? "Space" : e.key.length === 1 ? e.key.toUpperCase() : e.key.replace("Arrow", "");
      const k = (e.ctrlKey ? "Ctrl+" : "") + (e.altKey ? "Alt+" : "") + l;
      const id = ++n.current;
      setKeys((p) => [...p.slice(-3), { id, k }]);
      setTimeout(() => setKeys((p) => p.filter((q) => q.id !== id)), 1000);
      for (let i = 0; i < 10; i++) { // key shockwave from random nodes
        const nd = nodes[(Math.random() * nodes.length) | 0];
        if (nd) { nd.vx += (Math.random() - 0.5) * 5; nd.vy += (Math.random() - 0.5) * 5; }
      }
    };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const loop = () => {
      m.cx += (m.x - m.cx) * 0.25; m.cy += (m.y - m.cy) * 0.25;
      if (cur.current) cur.current.style.transform = `translate(${m.cx}px,${m.cy}px)`;
      ctx.clearRect(0, 0, W, H);
      for (const p of nodes) {
        const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
        if (d < 140 && d > 0) { p.vx += (dx / d) * 0.12; p.vy += (dy / d) * 0.12; }
        p.vx *= 0.985; p.vy *= 0.985;
        if (Math.abs(p.vx) + Math.abs(p.vy) < 0.25) { p.vx += (Math.random() - 0.5) * 0.04; p.vy += (Math.random() - 0.5) * 0.04; }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.strokeStyle = `rgba(203,166,247,${0.28 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - m.x, a.y - m.y);
        if (dm < 190) { ctx.strokeStyle = `rgba(148,226,213,${0.7 * (1 - dm / 190)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
        ctx.fillStyle = dm < 190 ? "#94e2d5" : "rgba(203,166,247,.7)";
        ctx.beginPath(); ctx.arc(a.x, a.y, dm < 190 ? 2.4 : 1.6, 0, 6.28); ctx.fill();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vx *= 0.95; s.vy *= 0.95; s.life! -= 0.025;
        if (s.life! <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(250,179,135,${s.life})`; ctx.fillRect(s.x, s.y, 3, 3);
      }
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) raf = requestAnimationFrame(loop);
    addEventListener("resize", resize); addEventListener("pointermove", move);
    addEventListener("pointerdown", down); addEventListener("pointerup", up); addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize); removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down); removeEventListener("pointerup", up); removeEventListener("keydown", key);
    };
  }, []);

  return (
    <>
      <div className="wall" aria-hidden>
        <div className="blob" style={{ width: 520, height: 520, left: "-8%", top: "-10%", background: "#6d4aff" }} />
        <div className="blob" style={{ width: 460, height: 460, right: "-6%", top: "20%", background: "#1f7ae0", animationDelay: "-8s" }} />
        <div className="blob" style={{ width: 380, height: 380, left: "35%", bottom: "-14%", background: "#d6428f", animationDelay: "-14s" }} />
        <div className="grid-bg" />
        <div className="spot" />
        <canvas ref={cv} className="absolute inset-0" />
      </div>
      <style>{`
        .cur{position:fixed;left:0;top:0;z-index:99;pointer-events:none}
        .cur i{display:block;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;border:2px solid var(--mauve);background:rgba(203,166,247,.15);
          transition:width .2s,height .2s,margin .2s,background .2s,transform .1s;mix-blend-mode:screen}
        .cur.hot i{width:44px;height:44px;margin:-22px 0 0 -22px;background:rgba(137,180,250,.2);border-color:var(--blue)}
        .cur.press i{transform:scale(.6)}
        @media (pointer:coarse){.cur{display:none}}
      `}</style>
      <div ref={cur} className="cur"><i /></div>
      {rip.map((r) => <span key={r.id} className="ripple" style={{ left: r.x, top: r.y }} />)}
      <div className="mono pointer-events-none fixed bottom-14 left-4 z-[96] flex gap-2">
        {keys.map((k) => <span key={k.id} className="keycap">{k.k}</span>)}
      </div>
    </>
  );
}
