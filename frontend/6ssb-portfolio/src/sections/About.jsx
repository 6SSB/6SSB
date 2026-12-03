import { Code2, Cpu, Gamepad2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
const facts = [
  { icon: Code2, title: "Build with purpose", text: "Turning ideas into interfaces, tools and useful digital experiences." },
  { icon: Cpu, title: "Understand the system", text: "Exploring what happens beyond the screen — APIs, servers, databases and AI." },
  { icon: Gamepad2, title: "Play. Learn. Create.", text: "Gaming keeps me curious about interactive worlds, systems and communities." }
];
export default function About() {
  return <section className="section-wrap content-section" id="about">
    <SectionHeading eyebrow="01 / THE PERSON" title={<>Curiosity is the<br /><span className="muted-title">starting point.</span></>} description="Not just writing code — learning the thinking behind it." />
    <div className="about-layout">
      <div className="about-intro" data-reveal>
        <p className="large-copy">I’m a developer who loves exploring technology and making things that feel meaningful.</p>
        <p className="body-copy">My journey moves between frontend development, backend engineering, AI experiments and community projects. I’m still learning, but I care about building strong foundations instead of blindly copying solutions.</p>
        <div className="signature">6SSB<span>✳</span></div>
      </div>
      <div className="fact-list">{facts.map(({ icon: Icon, title, text }, i) =>
        <article className="fact-card" data-reveal key={title}>
          <span className="fact-index">0{i + 1}</span><span className="fact-icon"><Icon size={19} /></span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </article>)}</div>
    </div>
  </section>;
}
