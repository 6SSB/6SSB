import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import Logo3D from "../components/Logo3D";
import SoundController from "../components/SoundController";
import { identity, interestPillars } from "../data/content";

export default function Hero({ onNavigate }) {
  const [selectedPillar, setSelectedPillar] = useState(interestPillars[0].id);

  return (
    <section id="home" className="hero-section">
      <div className="content-container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-eyebrow">
              <Sparkles size={14} color="#126BFF" />
              <span>
                Online Identity: <strong>{identity.brand}</strong>
              </span>
              <span className="hero-accent-tag">// {identity.name}</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{identity.name}</span>.
              <br />
              Building online as {identity.brand}.
            </h1>

            <div className="hero-identity-line">
              <span className="hero-identity-pill">{identity.brand}</span>
              <span>{identity.role}</span>
            </div>

            <p className="hero-description">
              {identity.tagline} My focus spans full-stack web applications, AI &amp; machine
              learning experiments, backend systems, web security, community technology projects,
              and game-inspired interactive design.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate("works")}
              >
                <span>Explore My Works</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate("contact")}
              >
                <Mail size={17} />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="hero-pillars" role="list" aria-label="Core areas of interest">
              {interestPillars.map((pillar) => {
                const isSelected = selectedPillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="listitem"
                    className={`hero-pillar-btn ${isSelected ? "is-selected" : ""}`}
                    onClick={() => setSelectedPillar(pillar.id)}
                  >
                    <span className="hero-pillar-title">{pillar.title}</span>
                    <span className="hero-pillar-detail">{pillar.detail}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="hero-visual-col">
            <Logo3D />
            <div className="hero-visual-caption">
              INTERACTIVE 3D EMBLEM // MOVE POINTER TO TILT
            </div>
            <SoundController />
          </div>
        </div>
      </div>
    </section>
  );
}
