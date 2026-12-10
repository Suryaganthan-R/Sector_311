"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { distributionConfig } from "@/config/distribution";
import { useEffect, useRef } from "react";

const systemInfo = [
  { label: "PROJECT", value: "SECTOR #311" },
  { label: "BUILD", value: "v1.0" },
  { label: "BASE", value: "LINUX FROM SCRATCH" },
  { label: "INTERFACE", value: "TTY / CLI" },
  { label: "BOOT", value: "INITRAMFS" },
  { label: "FILESYSTEM", value: "SQUASHFS" },
  { label: "STATUS", value: "EXPERIMENTAL" },
];

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  const yTransform = useTransform(scrollY, [0, 500], [0, 100]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    const particleCount = 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid
      ctx.strokeStyle = "rgba(183, 255, 54, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw and update particles
      particles.forEach((p) => {
        // Mouse attraction
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx += (dx / dist) * 0.005;
          p.vy += (dy / dist) * 0.005;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(183, 255, 54, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(183, 255, 54, ${0.05 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-10"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-gradient-radial from-[rgba(183,255,54,0.03)] via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-primary" />

      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-accent-primary">CUSTOM LINUX OPERATING SYSTEM</span>
        </motion.div>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h1 className="font-display font-bold uppercase tracking-tight leading-[0.95] text-text-primary">
            <span className="block text-6xl md:text-8xl lg:text-9xl">SECTOR</span>
            <span className="block text-6xl md:text-8xl lg:text-9xl text-accent-primary">#311</span>
          </h1>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="font-display text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed text-text-primary mb-6">
            <span className="block">BUILT FROM SCRATCH.</span>
            <span className="block text-accent-primary">RUNNING BEYOND DEFAULTS.</span>
          </p>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-2xl mx-auto">
            A custom Linux operating system built from the ground up using Linux From Scratch. Minimal by design. Engineered through experimentation.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <a
            href={distributionConfig.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative w-full sm:w-auto px-8 py-4 font-mono text-sm uppercase tracking-wider text-bg-primary bg-accent-primary hover:bg-accent-secondary transition-colors overflow-hidden before:absolute before:inset-0 before:bg-accent-secondary before:translate-x-[-100%] before:transition-transform hover:before:translate-x-0"
          >
            <span className="relative z-10">DOWNLOAD v1.0</span>
          </a>
          <Link
            href="#about"
            className="relative w-full sm:w-auto px-8 py-4 font-mono text-sm uppercase tracking-wider text-text-primary border border-border hover:border-accent-primary hover:text-accent-primary transition-colors bg-bg-secondary/50 backdrop-blur-sm"
          >
            EXPLORE THE SYSTEM
          </Link>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {systemInfo.map((item, index) => (
            <motion.div
              key={item.label}
              className="relative p-4 md:p-6 bg-bg-secondary/50 backdrop-blur-sm border border-border hover:border-accent-primary/50 transition-colors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + index * 0.05, duration: 0.5 }}
            >
              <div className="font-mono text-xs uppercase tracking-wider text-text-muted mb-1">{item.label}</div>
              <div className="font-display font-bold text-lg md:text-xl text-text-primary">{item.value}</div>
              <div className="absolute top-0 left-0 w-1 h-1 bg-accent-primary" />
              <div className="absolute bottom-0 right-0 w-1 h-1 bg-accent-primary" />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted font-mono text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ transform: `translateX(-50%) translateY(${yTransform}px)` }}
      >
        <span className="animate-bounce">SCROLL</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-bounce" style={{ animationDelay: "0.2s" }}>
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}