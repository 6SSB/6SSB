import logoImg from "../assets/6ssb-logo.jpg";
import { identity } from "../data/content";

export default function Footer() {
  return (
    <div className="content-container">
      <footer className="site-footer">
        <div className="footer-brand">
          <img src={logoImg} alt="6SSB Logo" />
          <span>
            {identity.brand} — {identity.name}
          </span>
        </div>
        <div>Built with React, Vite &amp; Framer Motion &bull; {identity.brand}</div>
      </footer>
    </div>
  );
}
