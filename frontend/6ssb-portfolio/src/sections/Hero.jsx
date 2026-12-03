import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AudioToggle from "../components/AudioToggle";

export default function Hero() {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 90, damping: 18 });
  const sy = useSpring(y, { stiffness: 90, damping: 18 });
  const rotateX = useTransform(sy, [-.5, .5], [9, -9]);
  const rotateY = useTransform(sx, [-.5, .5], [-12, 12]);
  const move = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - .5);
    y.set((e.clientY - rect.top) / rect.height - .5);
  };
  const reset = () => { x.set(0); y.set(0); };

  return <section className="hero section-wrap" id="top" onPointerMove={move} onPointerLeave={reset}>
    <div className="hero-copy">
      <div className="availability"><span className="pulse-dot" /> OPEN TO BUILDING COOL THINGS</div>
      <p className="hero-kicker">Developer · Builder · Curious mind</p>
      <h1>Ideas into<br /><span className="gradient-text">digital reality.</span></h1>
      <p className="hero-description">I’m 6SSB — a developer in progress, exploring the web, backend systems and AI. I like understanding how things work, then building something useful with that knowledge.</p>
      <div className="hero-actions">
        <a className="button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
        <a className="button-quiet" href="#about">A little about me <ArrowDown size={16} /></a>
      </div>
      <div className="hero-meta"><span>BASED IN INDIA</span><span className="meta-line" /><span>LEARNING BY BUILDING</span></div>
    </div>
    <div className="hero-art" aria-label="Interactive abstract 6SSB visual">
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
      <motion.div className="core-wrap" style={{ rotateX, rotateY }}>
        <div className="core-glow" /><div className="core">
          <span className="core-small">DIGITAL IDENTITY</span><strong>6SSB</strong>
          <span className="core-line" /><span className="core-caption">THINK · BUILD · EVOLVE</span>
        </div>
      </motion.div>
      <span className="orbit-label label-top">CREATIVE SYSTEMS</span>
      <span className="orbit-label label-bottom">ALWAYS IN PROGRESS</span>
      <span className="art-cross cross-a">✳</span><span className="art-cross cross-b">✳</span>
    </div>
    <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-track"><i /></span><AudioToggle /></div>
  </section>;
}
