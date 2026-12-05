import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import logoImg from "../assets/6ssb-logo.jpg";

/**
 * Stylish pointer-reactive 3D animated logo showcase for the Home hero.
 * Layers orbital energy rings, specular glass sheen, and floating 3D tags around the 6SSB emblem.
 */
export default function Logo3D() {
  const stageRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 170, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 170, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  const sheenX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.34), rgba(18, 107, 255, 0.16) 34%, transparent 66%)`;

  const handlePointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={stageRef}
      className="logo3d-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      data-cursor="interactive"
    >
      <div className="logo3d-ambient-glow" aria-hidden="true" />

      <motion.div
        className="logo3d-card"
        style={{ rotateX, rotateY }}
        animate={{ y: [0, -8, 0] }}
        transition={{
          y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div className="logo3d-ring logo3d-ring--outer" aria-hidden="true" />
        <div className="logo3d-ring logo3d-ring--mid" aria-hidden="true" />

        <div className="logo3d-core">
          <img
            src={logoImg}
            alt="6SSB 3D Emblem Logo"
            className="logo3d-image"
          />
          <motion.div
            className="logo3d-sheen"
            style={{ background: sheenBg }}
            aria-hidden="true"
          />
        </div>

        <div className="logo3d-badge logo3d-badge--top">
          <span className="logo3d-badge-dot" />
          6SSB // LIVE
        </div>
        <div className="logo3d-badge logo3d-badge--bottom">
          SABITH • FULL-STACK &amp; AI
        </div>
      </motion.div>
    </motion.div>
  );
}
