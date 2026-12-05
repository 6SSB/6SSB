import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.header
      className="section-header"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-header-eyebrow">
        <span className="section-header-dot" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="section-header-title">{title}</h2>
      {description ? <p className="section-header-desc">{description}</p> : null}
    </motion.header>
  );
}
