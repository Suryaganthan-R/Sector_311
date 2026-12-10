"use client";

import { useEffect, useRef, useState } from "react";

/** Wallpaper, cursor, click ripples and on-screen key display. */
export function Fx() {
  const cur = useRef<HTMLDivElement>(null);
  const [keys, setKeys] = useState<{ id: number; k: string }[]>([]);
  const [rip, setRip] = useState<{ id: number; x: number; y: number }[]>([]);
  const n = useRef(0);

  useEffect(() => {
    const r = document.documentElement.style;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      r.setProperty("--mx", tx + "px"); r.setProperty("--my", ty + "px");
      const hot = (e.target as HTMLElement).closest("a,button,input,.titlebar,[data-hot]");
      cur.current?.classList.toggle("hot", !!hot);
    };
    const loop = () => {
      x += (tx - x) * 0.25; y += (ty - y) * 0.25;
      if (cur.current) cur.current.style.transform = `translate(${x}px,${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const down = (e: PointerEvent) => {
      const id = ++n.current;
      setRip((p) => [...p.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setRip((p) => p.filter((q) => q.id !== id)), 700);
      cur.current?.classList.add("press");
    };
    const up = () => cur.current?.classList.remove("press");
    const key = (e: KeyboardEvent) => {
      if (["Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
      const l = e.key === " " ? "Space" : e.key.length === 1 ? e.key.toUpperCase() : e.key.replace("Arrow", "");
      const k = (e.ctrlKey ? "Ctrl+" : "") + (e.altKey ? "Alt+" : "") + l;
      const id = ++n.current;
      setKeys((p) => [...p.slice(-3), { id, k }]);
      setTimeout(() => setKeys((p) => p.filter((q) => q.id !== id)), 1000);
    };
    addEventListener("pointermove", move); addEventListener("pointerdown", down);
    addEventListener("pointerup", up); addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move); removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up); removeEventListener("keydown", key);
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
      <div className="mono pointer-events-none fixed bottom-4 left-4 z-[96] flex gap-2">
        {keys.map((k) => <span key={k.id} className="keycap">{k.k}</span>)}
      </div>
    </>
  );
}
