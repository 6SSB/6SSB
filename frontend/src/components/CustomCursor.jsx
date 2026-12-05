import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

/**
 * Lightweight, GPU-composited custom cursor using the 6SSB colour palette.
 * Avoids React re-renders and canvas overhead on pointer movement for zero-lag tracking.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateSupport = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle("has-custom-cursor", shouldEnable);
    };

    updateSupport();
    finePointer.addEventListener("change", updateSupport);
    reducedMotion.addEventListener("change", updateSupport);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", updateSupport);
      reducedMotion.removeEventListener("change", updateSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const pointer = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let lastTarget = null;
    let lastTime = performance.now();
    let rafId = 0;

    const applyTransforms = () => {
      if (dotRef.current) {
        const dotScale = isPressed ? 0.8 : isHovering ? 1.25 : 1;
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }
      if (ringRef.current) {
        const ringScale = isPressed ? 0.78 : isHovering ? 1.38 : 1;
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      }
    };

    const setVisibility = (nextVisible) => {
      if (isVisible === nextVisible) return;
      isVisible = nextVisible;
      const opacity = nextVisible ? "1" : "0";
      if (dotRef.current) dotRef.current.style.opacity = opacity;
      if (ringRef.current) ringRef.current.style.opacity = opacity;
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Frame-rate independent snappy smoothing
      const factor = 1 - Math.exp(-26 * dt);
      const dx = pointer.x - ring.x;
      const dy = pointer.y - ring.y;

      ring.x += dx * factor;
      ring.y += dy * factor;

      applyTransforms();

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ring.x = pointer.x;
        ring.y = pointer.y;
        applyTransforms();
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;

      if (!isVisible) {
        ring.x = pointer.x;
        ring.y = pointer.y;
        setVisibility(true);
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const nextHover =
          e.target instanceof Element && Boolean(e.target.closest(INTERACTIVE_SELECTOR));
        if (nextHover !== isHovering) {
          isHovering = nextHover;
          dotRef.current?.classList.toggle("is-hovering", isHovering);
          ringRef.current?.classList.toggle("is-hovering", isHovering);
        }
      }

      // Update inner dot immediately for 0ms latency
      if (dotRef.current) {
        const dotScale = isPressed ? 0.8 : isHovering ? 1.25 : 1;
        dotRef.current.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      scheduleTick();
    };

    const onPointerDown = () => {
      isPressed = true;
      ringRef.current?.classList.add("is-pressed");
      applyTransforms();
    };

    const onPointerUp = () => {
      isPressed = false;
      ringRef.current?.classList.remove("is-pressed");
      applyTransforms();
    };

    const onMouseLeave = () => setVisibility(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" style={{ opacity: 0 }} aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />
    </>
  );
}
