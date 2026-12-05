import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, X } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { opinions } from "../data/content";

export default function Opinions() {
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="opinions" className="section-block">
      <div className="content-container">
        <SectionHeader
          eyebrow="04 / My Opinions"
          title={
            <>
              Perspectives on <span className="gradient-text">Code, AI &amp; Craft</span>
            </>
          }
          description="Short editorial notes from my learning journey—on building real systems, using AI responsibly, thinking about security early, and interactive design."
        />

        <div className="opinions-grid">
          {opinions.map((article, idx) => (
            <motion.button
              key={article.id}
              type="button"
              className="glass-card opinion-card"
              onClick={() => setActiveArticle(article)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <div className="opinion-meta">
                <span className="opinion-topic">{article.date}</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="opinion-title">{article.title}</h3>
              <p className="opinion-excerpt">{article.excerpt}</p>

              <div className="opinion-footer">
                <div className="opinion-tags">
                  {article.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="opinion-read-cta">
                  <BookOpen size={15} />
                  <span>Read</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeArticle && (
          <motion.div
            className="article-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
          >
            <motion.article
              className="article-modal"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="opinion-modal-title"
            >
              <div className="article-modal-header">
                <div>
                  <div className="opinion-meta" style={{ marginBottom: "0.45rem" }}>
                    <span className="opinion-topic">{activeArticle.date}</span>
                    <span>{activeArticle.readTime}</span>
                  </div>
                  <h3 id="opinion-modal-title" className="opinion-title">
                    {activeArticle.title}
                  </h3>
                </div>

                <button
                  type="button"
                  className="article-close-btn"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="article-modal-body">
                {activeArticle.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
