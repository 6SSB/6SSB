import { useEffect } from "react";
import Atmosphere from "./components/Atmosphere";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Work from "./sections/Work";
import Focus from "./sections/Focus";
import Contact from "./sections/Contact";

export default function App() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <><Atmosphere /><Navbar /><main><Hero /><About /><Work /><Focus /><Contact /></main><Footer /></>;
}
