// The old site's moving tsParticles net, redone as a small canvas (no library).
// Same white linked dots and repulse-on-hover, plus:
// - lines reach out to the cursor (sand colour)
// - a few dots use the old palette accents (mint, sand, ice)
// - clicking empty space adds a dot (the old "push" mode)
// - pauses while the tab is hidden; slows right down for reduced motion
import { useEffect, useRef } from "react";

const TINTS = ["255,255,255", "255,255,255", "255,255,255", "153,191,180", "229,224,197", "205,226,235"];
const LINK = 150;
const CURSOR = 200;
const REPULSE = 110;

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: string;
}

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.15 : 1;
    const mouse = { x: -999, y: -999 };
    let w = 0;
    let h = 0;
    let raf = 0;
    const dots: Dot[] = [];

    const add = (x = Math.random() * w, y = Math.random() * h) =>
      dots.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        r: 1 + Math.random() * 3.2,
        c: TINTS[(Math.random() * TINTS.length) | 0],
      });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (w * h) / 11000));
      while (dots.length < n) add();
      dots.length = n;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -999;
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest("a,button,input,textarea,canvas,.card,nav")) add(e.clientX, e.clientY);
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of dots) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < REPULSE && d > 0) {
          p.x += (dx / d) * 1.6 * speed;
          p.y += (dy / d) * 1.6 * speed;
        }
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(255,255,255,${0.45 * (1 - d / LINK)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < CURSOR) {
          ctx.strokeStyle = `rgba(229,224,197,${0.7 * (1 - dm / CURSOR)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${a.c},0.65)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas id="particles" ref={ref} aria-hidden />;
}
