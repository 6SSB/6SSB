import { Braces, Server, BrainCircuit, Database } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { capabilities } from "../data/content";
const icons = [Braces, Server, BrainCircuit, Database];
export default function Focus() {
  return <section className="section-wrap content-section focus-section" id="focus">
    <SectionHeading eyebrow="03 / CURRENT DIRECTION" title={<>Learning the craft.<br /><span className="muted-title">Expanding the range.</span></>} description="The areas I’m actively exploring and improving in." />
    <div className="focus-grid">{capabilities.map((item, i) => {
      const Icon = icons[i];
      return <article className="focus-card" data-reveal key={item.title}>
        <div className="focus-card-head"><span>0{i + 1}</span><Icon size={21} /></div>
        <h3>{item.title}</h3><p>{item.detail}</p>
      </article>;
    })}</div>
    <div className="learning-strip" data-reveal><span className="learning-dot" /> CURRENT MODE <strong>LEARN → BUILD → IMPROVE</strong><span className="learning-note">One step at a time. No shortcuts.</span></div>
  </section>;
}
