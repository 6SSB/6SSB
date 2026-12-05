import { motion } from "framer-motion";
import logoImg from "../assets/6ssb-logo.jpg";

/**
 * Initial loading experience:
 * thin animated progress line, 6SSB identity reveal, and blue/violet light transition.
 */
export default function Loader({ onComplete }) {
  return (
    <motion.div
      className="loader-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-label="Loading 6SSB Portfolio"
    >
      <div className="loader-top-track">
        <motion.div
          className="loader-top-bar"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={onComplete}
        />
      </div>

      <motion.div
        className="loader-aura"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1.15, opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />

      <motion.div
        className="loader-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="loader-logo-ring"
          initial={{ scale: 0.82, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={logoImg} alt="6SSB Logo" className="loader-logo-img" />
        </motion.div>
        <div className="loader-brand">6SSB</div>
        <div className="loader-sub">Sabith // Developer Portfolio</div>
      </motion.div>
    </motion.div>
  );
}
