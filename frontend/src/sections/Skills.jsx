import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { skillCategories } from "../data/content";

const CATEGORY_ICONS = {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section-block">
      <div className="content-container">
        <SectionHeader
          eyebrow="02 / My Skills"
          title={
            <>
              Technical Stack &amp; <span className="gradient-text">Capabilities</span>
            </>
          }
          description="An honest view of the languages, frameworks, databases, AI explorations, and developer tools I work with—organized by where each fits in my stack."
        />

        <div className="skills-grid">
          {skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="glass-card skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-card-head">
                  <div className="skill-icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card-title">{category.title}</h3>
                    <p className="skill-card-summary">{category.summary}</p>
                  </div>
                </div>

                <div className="skill-list">
                  {category.items.map((item) => (
                    <div key={item.name} className="skill-row">
                      <span className="skill-name">{item.name}</span>
                      <span className="skill-level-pill">{item.level}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
