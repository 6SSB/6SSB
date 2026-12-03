export default function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading" data-reveal>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>
    {description ? <p>{description}</p> : null}
  </div>;
}
