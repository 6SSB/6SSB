import { ArrowUpRight, Layers3 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/content";
export default function Work() {
  return <section className="section-wrap content-section" id="work">
    <SectionHeading eyebrow="02 / SELECTED BUILDS" title={<>A few things<br /><span className="muted-title">taking shape.</span></>} description="Projects, experiments and learning milestones — each one teaches me something new." />
    <div className="project-grid">{projects.map((project) =>
      <article className="project-card" data-reveal key={project.number}>
        <div className="project-top"><span>{project.number} / PROJECT</span><span className="project-status"><i />{project.status}</span></div>
        <div className="project-symbol"><Layers3 size={28} strokeWidth={1.2} /></div>
        <p className="project-type">{project.type}</p><h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-bottom"><span>PROJECT NOTES</span><span className="arrow-placeholder"><ArrowUpRight size={18} /></span></div>
      </article>)}</div>
  </section>;
}
