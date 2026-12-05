import { useEffect, useRef } from "react";

/**
 * Midnight cinematic atmosphere with subtle grid, blue/violet ambient orbs,
 * and a soft pointer-reactive spotlight updated via CSS variables without React re-renders.
 */
export default function Atmosphere() {
  const glowRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    let latestX = 55;
    let latestY = 30;

    const commit = () => {
      rafId = 0;
      if (glowRef.current) {
        glowRef.current.style.setProperty("--mx", `${latestX}%`);
        glowRef.current.style.setProperty("--my", `${latestY}%`);
      }
    };

    const onMove = (e) => {
      latestX = (e.clientX / window.innerWidth) * 100;
      latestY = (e.clientY / window.innerHeight) * 100;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="atmosphere-layer" aria-hidden="true">
      <div className="atmosphere-grid" />
      <div className="atmosphere-orb atmosphere-orb--blue" />
      <div className="atmosphere-orb atmosphere-orb--violet" />
      <div className="atmosphere-orb atmosphere-orb--red" />
      <div
        ref={glowRef}
        className="atmosphere-pointer-glow"
        style={{
          "--mx": "55%",
          "--my": "30%",
          background:
            "radial-gradient(560px circle at var(--mx) var(--my), rgba(18, 107, 255, 0.11), rgba(113, 60, 255, 0.05) 40%, transparent 72%)",
        }}
      />
    </div>
  );
}
