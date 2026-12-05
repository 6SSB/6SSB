import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Link2, Mail, MessageCircle, Send } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { identity } from "../data/content";

const TOPICS = [
  "Freelance Web Project",
  "Full-Stack / API Work",
  "Community Support / Collab",
  "General Inquiry",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GitHubMark() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact({ topic, onTopicChange }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [discordCopied, setDiscordCopied] = useState(false);

  const activeTopic = TOPICS.includes(topic) ? topic : TOPICS[0];

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = "Please write at least 15 characters describing your inquiry.";
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(`[6SSB Portfolio] ${data.topic} — ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.topic}\n\n${data.message}`
    );
    return `mailto:${identity.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      topic: activeTopic,
      message: form.message.trim(),
    };

    setSubmittedData(payload);
    window.location.href = buildMailtoHref(payload);
  };

  const handleCopyMessage = async () => {
    if (!submittedData || !navigator.clipboard) return;
    const text = `To: ${identity.email}\nSubject: [6SSB Portfolio] ${submittedData.topic}\nFrom: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleCopyDiscord = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(identity.discordHandle);
    setDiscordCopied(true);
    setTimeout(() => setDiscordCopied(false), 2200);
  };

  return (
    <section id="contact" className="section-block">
      <div className="content-container">
        <SectionHeader
          eyebrow="06 / Contact Me"
          title={
            <>
              Let&apos;s Build Something <span className="gradient-text">Memorable</span>
            </>
          }
          description="Have a project idea, freelance inquiry, or just want to connect on development, AI, or community work? Reach out directly."
        />

        <div className="contact-layout">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="contact-email-box">
              <div className="mono-label">Direct Email</div>
              <a href={`mailto:${identity.email}`} className="contact-email-link">
                <Mail size={20} color="#126BFF" />
                <span>{identity.email}</span>
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="contact-social-list">
              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-social-item"
              >
                <div className="contact-social-left">
                  <span style={{ color: "#126BFF", display: "grid", placeItems: "center" }}>
                    <GitHubMark />
                  </span>
                  <div>
                    <div style={{ fontWeight: 600 }}>GitHub (6SSB)</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      github.com/6SSB
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={identity.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-social-item"
              >
                <div className="contact-social-left">
                  <span style={{ color: "#FF304F", display: "grid", placeItems: "center" }}>
                    <InstagramMark />
                  </span>
                  <div>
                    <div style={{ fontWeight: 600 }}>Instagram (@6ssb_sabith)</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      instagram.com/6ssb_sabith
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={identity.gunsLolUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-social-item"
              >
                <div className="contact-social-left">
                  <Link2 size={19} color="#126BFF" />
                  <div>
                    <div style={{ fontWeight: 600 }}>guns.lol Profile</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      guns.lol/6ssb
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={17} />
              </a>

              <button
                type="button"
                onClick={handleCopyDiscord}
                className="contact-social-item"
                style={{ width: "100%", textAlign: "left" }}
              >
                <div className="contact-social-left">
                  <MessageCircle size={19} color="#713CFF" />
                  <div>
                    <div style={{ fontWeight: 600 }}>Discord ({identity.discordHandle})</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                      {discordCopied ? "Username copied to clipboard!" : "Click to copy Discord username"}
                    </div>
                  </div>
                </div>
                {discordCopied ? <Check size={17} color="#126BFF" /> : <Copy size={16} />}
              </button>
            </div>

            <p className="form-honesty-note">{identity.locationNote}.</p>
          </motion.div>

          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`form-input ${errors.name ? "has-error" : ""}`}
                    placeholder="e.g. Alex"
                    value={form.name}
                    onChange={handleChange("name")}
                  />
                  {errors.name && <span className="form-error-text">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className={`form-input ${errors.email ? "has-error" : ""}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange("email")}
                  />
                  {errors.email && <span className="form-error-text">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic" className="form-label">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  className="form-select"
                  value={activeTopic}
                  onChange={(e) => onTopicChange(e.target.value)}
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  className={`form-textarea ${errors.message ? "has-error" : ""}`}
                  placeholder="Tell Sabith (6SSB) about your project, idea, or question..."
                  value={form.message}
                  onChange={handleChange("message")}
                />
                {errors.message && <span className="form-error-text">{errors.message}</span>}
              </div>

              <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>

              {submittedData && (
                <div className="form-notice" role="status">
                  <div>
                    Opening your email app to send this message directly to{" "}
                    <strong>{identity.email}</strong>.
                  </div>
                  <div className="form-notice-actions">
                    <a href={buildMailtoHref(submittedData)} className="work-link-btn">
                      <Mail size={14} />
                      <span>Open Email App</span>
                    </a>
                    <button type="button" className="work-link-btn" onClick={handleCopyMessage}>
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? "Copied" : "Copy Message"}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
