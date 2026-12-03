import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links = [["About", "#about"], ["Work", "#work"], ["Focus", "#focus"], ["Contact", "#contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <a className="brand" href="#top" aria-label="6SSB home"><span className="brand-mark">6</span><span>SSB<span className="brand-dot">.</span></span></a>
    <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
      {links.map(([name, href]) => <a href={href} key={href} onClick={close}>{name}</a>)}
      <a className="nav-cta" href="#contact" onClick={close}>Let’s talk <ArrowUpRight size={15} /></a>
    </nav>
    <button className="menu-toggle" type="button" onClick={() => setOpen(v => !v)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
  </header>;
}
