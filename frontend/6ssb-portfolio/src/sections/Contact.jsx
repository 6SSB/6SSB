import { ArrowUpRight, Github, MessageCircle } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
// Replace these placeholders with your real public contact details.
const email = "hello@6ssb.in";
const githubUrl = "https://github.com/";
const discordUrl = "https://discord.com/";
export default function Contact() {
  return <section className="section-wrap content-section contact-section" id="contact">
    <SectionHeading eyebrow="04 / GET IN TOUCH" title={<>Have an idea?<br /><span className="gradient-text">Let’s make it real.</span></>} description="Interested in a project, collaboration or a good conversation about technology? Reach out." />
    <div className="contact-panel" data-reveal>
      <div><span className="contact-label">THE BEST WAY TO REACH ME</span>
        <a className="email-link" href={`mailto:${email}`}>{email}<ArrowUpRight size={22} /></a>
        <p className="contact-hint">Update the email and social links in sections/Contact.jsx before publishing.</p>
      </div>
      <div className="contact-side"><span>ELSEWHERE</span>
        <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
        <a href={discordUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Discord <ArrowUpRight size={15} /></a>
      </div>
    </div>
  </section>;
}
