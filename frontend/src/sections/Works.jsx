import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Globe } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { projects } from "../data/content";

const STATUS_FILTERS = ["All", "Active", "In Progress", "Experiment", "Offline"];

export default function Works() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.status === activeFilter);
  }, [activeFilter]);

  return (
    <section id="works" className="section-block">
      <div className="content-container">
        <SectionHeader
          eyebrow="03 / My Works"
          title={
            <>
              Selected Projects &amp; <span className="gradient-text">Experiments</span>
            </>
          }
          description="Real projects I am building and exploring—spanning community platforms, full-stack Django + React practice, and AI tooling experiments."
        />

        <div className="works-filter-bar" role="tablist" aria-label="Filter projects by status">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={activeFilter === status}
              className={`filter-chip ${activeFilter === status ? "is-active" : ""}`}
              onClick={() => setActiveFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="works-grid">
          {filteredProjects.map((project, idx) => {
            const badgeClass =
              project.status === "Offline"
                ? "work-status-badge--offline"
                : project.status === "Active" || project.status === "In Progress"
                  ? "work-status-badge--emphasis"
                  : "";
            return (
              <motion.article
                key={project.id}
                layout
                className="glass-card work-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="work-card-top">
                  <span className="work-number">PROJECT // {project.number}</span>
                  <span className={`work-status-badge ${badgeClass}`}>
                    <span className="work-status-dot" aria-hidden="true" />
                    {project.status}
                  </span>
                </div>

                <div>
                  <div className="work-category">{project.category}</div>
                  <h3 className="work-title">{project.name}</h3>
                </div>

                <p className="work-desc">{project.description}</p>

                <ul className="work-highlights">
                  {project.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                <div className="work-tech-row">
                  {project.tech.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="work-card-footer">
                  <span className="work-availability">{project.availabilityNote}</span>
                  <div className="work-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="work-link-btn"
                        target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                        rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
                      >
                        <Globe size={14} />
                        <span>Live</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        className="work-link-btn"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FolderGit2 size={14} />
                        <span>Repo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
