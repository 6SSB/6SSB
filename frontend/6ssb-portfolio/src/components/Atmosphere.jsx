import { useEffect, useRef } from "react";

export default function Atmosphere() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0, h = 0, frame = 0, dots = [];
    const pointer = { x: -1000, y: -1000 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.7);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.floor(w * ratio); canvas.height = Math.floor(h * ratio);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = Array.from({ length: Math.min(65, Math.max(25, Math.floor(w / 20))) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .2, vy: (Math.random() - .5) * .2,
        r: Math.random() * 1.3 + .5
      }));
    };
    const move = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((p, i) => {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const dx = pointer.x - p.x, dy = pointer.y - p.y;
          if (Math.hypot(dx, dy) < 145) { p.x -= dx * .0007; p.y -= dy * .0007; }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(202,195,255,.62)"; ctx.fill();
        for (let j = i + 1; j < dots.length; j++) {
          const q = dots[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 105) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(137,119,255,${.13 * (1 - d / 105)})`;
            ctx.lineWidth = .7; ctx.stroke();
          }
        }
      });
      if (!reduce) frame = requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="ambient-canvas" aria-hidden="true" />;
}
