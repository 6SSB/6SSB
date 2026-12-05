import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Atmosphere from "./components/Atmosphere";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import Sidebar from "./components/Sidebar";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Opinions from "./sections/Opinions";
import Skills from "./sections/Skills";
import Support from "./sections/Support";
import Works from "./sections/Works";
import { navSections } from "./data/content";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedTopic, setSelectedTopic] = useState("Freelance Web Project");

  // Fallback timer ensures loader never blocks even under reduced-motion settings.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll-spy observer keeps the active sidebar item synchronized with viewport scroll.
  useEffect(() => {
    const sectionElements = navSections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectCollaboration = useCallback(
    (topicValue) => {
      setSelectedTopic(topicValue);
      handleNavigate("contact");
    },
    [handleNavigate]
  );

  return (
    <div className="app-shell">
      <CustomCursor />
      <Atmosphere />

      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Sidebar
        activeSection={activeSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      <main className={`main-viewport ${sidebarCollapsed ? "is-collapsed" : ""}`}>
        <Hero onNavigate={handleNavigate} />
        <div className="section-divider" aria-hidden="true" />
        <Skills />
        <div className="section-divider" aria-hidden="true" />
        <Works />
        <div className="section-divider" aria-hidden="true" />
        <Opinions />
        <div className="section-divider" aria-hidden="true" />
        <Support onSelectCollaboration={handleSelectCollaboration} />
        <div className="section-divider" aria-hidden="true" />
        <Contact topic={selectedTopic} onTopicChange={setSelectedTopic} />
        <Footer />
      </main>
    </div>
  );
}
