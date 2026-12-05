import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { collaborationSteps, supportTracks } from "../data/content";

export default function Support({ onSelectCollaboration }) {
  return (
    <section id="support" className="section-block">
      <div className="content-container">
        <SectionHeader
          eyebrow="05 / Support Me"
          title={
            <>
              Collaborate, Hire, or <span className="gradient-text">Support My Work</span>
            </>
          }
          description="Whether you need a custom website, want to collaborate on a full-stack build, or wish to support my community technology experiments—here is how we can work together transparently."
        />

        <div className="support-grid">
          {supportTracks.map((track, idx) => (
            <motion.article
              key={track.id}
              className="glass-card support-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className="support-card-head">
                <h3 className="support-title">{track.title}</h3>
                <span className="support-badge">{track.badge}</span>
              </div>

              <p className="support-desc">{track.description}</p>

              <ul className="support-list">
                {track.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} color="#126BFF" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-secondary"
                style={{ marginTop: "auto", width: "100%" }}
                onClick={() => onSelectCollaboration(track.topicValue)}
              >
                <span>{track.ctaLabel}</span>
                <ArrowRight size={16} />
              </button>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="glass-card support-process-panel"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          {collaborationSteps.map((item) => (
            <div key={item.step}>
              <div className="process-step-num">STEP {item.step}</div>
              <div className="process-step-title">{item.title}</div>
              <p className="process-step-detail">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
