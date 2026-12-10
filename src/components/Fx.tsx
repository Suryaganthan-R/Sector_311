"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "01ABCDEF/\\|<>{}$#_~".split("");

/** Background rain + cursor + click ripples + keypress keycaps. */
export function Fx() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [keys, setKeys] = useState<{ id: number; k: string }[]>([]);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const id = useRef(0);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const mouse = { x: -999, y: -999, rx: -999, ry: -999 };
    let cols: number[] = [];
    const size = 16;
    let raf = 0;
    const resize = () => {
      c.width = innerWidth;
      c.height = innerHeight;
      cols = Array.from({ length: Math.ceil(c.width / size) }, () => Math.random() * -50);
    };
    resize();
    addEventListener("resize", resize);

    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener("pointermove", move);

    const down = (e: PointerEvent) => {
      setRipples((r) => [...r.slice(-6), { id: ++id.current, x: e.clientX, y: e.clientY }]);
      // burst: cols near click jump
      const ci = Math.floor(e.clientX / size);
      for (let i = -6; i <= 6; i++) if (cols[ci + i] !== undefined) cols[ci + i] = e.clientY / size - 2;
    };
    addEventListener("pointerdown", down);

    const key = (e: KeyboardEvent) => {
      const label =
        e.key === " " ? "SPACE" : e.key.length === 1 ? e.key.toUpperCase() : e.key.replace("Arrow", "");
      const k = [e.ctrlKey && e.key !== "Control" ? "CTRL" : "", e.altKey && e.key !== "Alt" ? "ALT" : "", label]
        .filter(Boolean).join("+");
      const n = ++id.current;
      setKeys((p) => [...p.slice(-3), { id: n, k }]);
      setTimeout(() => setKeys((p) => p.filter((x) => x.id !== n)), 900);
      // keystroke makes rain flash column bursts
      for (let i = 0; i < 8; i++) cols[Math.floor(Math.random() * cols.length)] = 0;
    };
    addEventListener("keydown", key);

    const loop = () => {
      mouse.rx += (mouse.x - mouse.rx) * 0.18;
      mouse.ry += (mouse.y - mouse.ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${mouse.rx}px,${mouse.ry}px)`;
      if (dot.current) dot.current.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;

      ctx.fillStyle = "rgba(5,8,6,0.12)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = `${size - 2}px monospace`;
      for (let i = 0; i < cols.length; i++) {
        const x = i * size;
        const y = cols[i] * size;
        const d = Math.hypot(x - mouse.x, y - mouse.y);
        const near = d < 180;
        ctx.fillStyle = near ? "#9dffc4" : "rgba(57,255,136,0.35)";
        ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], x, y);
        if (y > c.height && Math.random() > 0.975) cols[i] = 0;
        cols[i] += near ? 1.8 : 0.5;
      }
      raf = requestAnimationFrame(loop);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) raf = requestAnimationFrame(loop);
    else { ctx.fillStyle = "#050806"; ctx.fillRect(0, 0, c.width, c.height); raf = requestAnimationFrame(function f() { mouse.rx += (mouse.x - mouse.rx) * 0.4; if (ring.current) ring.current.style.transform = `translate(${mouse.rx}px,${mouse.y}px)`; raf = requestAnimationFrame(f); }); }

    // cursor grows over interactive things
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest("a,button,input,.card,[data-hot]");
      ring.current?.classList.toggle("hot", !!t);
    };
    addEventListener("pointerover", over);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("keydown", key);
      removeEventListener("pointerover", over);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fixed inset-0 z-0 opacity-40" aria-hidden />
      <div className="vignette" />
      <style>{`
        .cur{position:fixed;left:0;top:0;z-index:99;pointer-events:none}
        .cur i{display:block;border-radius:50%}
        .ring i{width:34px;height:34px;margin:-17px 0 0 -17px;border:1px solid var(--g);transition:width .2s,height .2s,margin .2s,background .2s}
        .ring.hot i{width:56px;height:56px;margin:-28px 0 0 -28px;background:rgba(57,255,136,.12);box-shadow:0 0 20px rgba(57,255,136,.5)}
        .dotc i{width:6px;height:6px;margin:-3px 0 0 -3px;background:var(--g);box-shadow:0 0 10px var(--g)}
        @media (pointer:coarse){.cur{display:none}}
      `}</style>
      <div ref={ring} className="cur ring"><i /></div>
      <div ref={dot} className="cur dotc"><i /></div>
      {ripples.map((r) => (
        <span key={r.id} className="ripple" style={{ left: r.x, top: r.y }} />
      ))}
      <div className="key">{keys.map((k) => <span key={k.id}>{k.k}</span>)}</div>
    </>
  );
}
