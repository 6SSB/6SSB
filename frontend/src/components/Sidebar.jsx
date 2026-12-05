import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cpu,
  FileText,
  HeartHandshake,
  Home,
  Layers,
  Mail,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import logoImg from "../assets/6ssb-logo.jpg";
import { identity, navSections } from "../data/content";

const ICON_MAP = {
  Home,
  Cpu,
  Layers,
  FileText,
  HeartHandshake,
  Mail,
};

/**
 * Expandable vertical blue-glass sidebar inspired by ChatGPT's sidebar ergonomics.
 * Supports expanded (icons + labels) and collapsed (icons-only) states on desktop,
 * plus a responsive glassmorphic drawer on mobile viewports.
 */
export default function Sidebar({ activeSection, collapsed, onToggleCollapse, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (sectionId) => {
    onNavigate(sectionId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop Expandable Vertical Sidebar */}
      <aside
        className={`sidebar-desktop ${collapsed ? "is-collapsed" : ""}`}
        aria-label="Primary Portfolio Navigation"
      >
        <div className="sidebar-header">
          <a
            href="#home"
            className="sidebar-brand-link"
            onClick={(e) => {
              e.preventDefault();
              handleSelect("home");
            }}
            aria-label="6SSB Home"
          >
            <div className="sidebar-logo-frame">
              <img src={logoImg} alt="6SSB Logo" />
            </div>
            {!collapsed && (
              <div className="sidebar-brand-meta">
                <span className="sidebar-brand-title">{identity.brand}</span>
                <span className="sidebar-brand-sub">{identity.name}</span>
              </div>
            )}
          </a>

          <button
            type="button"
            className="sidebar-toggle-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Sections">
          {navSections.map((item) => {
            const Icon = ICON_MAP[item.icon] || Home;
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`sidebar-nav-item ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActivePill"
                    className="sidebar-active-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                {isActive && <span className="sidebar-active-bar" aria-hidden="true" />}

                <span className="sidebar-nav-icon">
                  <Icon size={19} strokeWidth={2} />
                </span>

                {!collapsed && (
                  <>
                    <span className="sidebar-nav-label">{item.label}</span>
                    <span className="sidebar-nav-index">{item.index}</span>
                  </>
                )}

                {collapsed && (
                  <span className="sidebar-tooltip" role="tooltip">
                    {item.label}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-status-pill" title={identity.statusLabel}>
            <span className="status-pulse-dot" aria-hidden="true" />
            {!collapsed && <span>{identity.statusLabel}</span>}
          </div>
        </div>
      </aside>

      {/* Mobile Floating Trigger (No top horizontal bar) */}
      <button
        type="button"
        className="mobile-nav-trigger"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
      >
        <img src={logoImg} alt="6SSB" />
        <span>{identity.brand}</span>
        <Menu size={17} />
      </button>

      {/* Mobile Slide-Over Glass Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="mobile-drawer"
              initial={{ x: "-105%" }}
              animate={{ x: 0 }}
              exit={{ x: "-105%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="sidebar-header">
                  <div className="sidebar-brand-link">
                    <div className="sidebar-logo-frame">
                      <img src={logoImg} alt="6SSB Logo" />
                    </div>
                    <div className="sidebar-brand-meta">
                      <span className="sidebar-brand-title">{identity.brand}</span>
                      <span className="sidebar-brand-sub">{identity.name}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="sidebar-toggle-btn"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                  >
                    <X size={17} />
                  </button>
                </div>

                <nav className="sidebar-nav">
                  {navSections.map((item) => {
                    const Icon = ICON_MAP[item.icon] || Home;
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelect(item.id);
                        }}
                        className={`sidebar-nav-item ${isActive ? "is-active" : ""}`}
                      >
                        {isActive && <span className="sidebar-active-bg" />}
                        <span className="sidebar-nav-icon">
                          <Icon size={19} />
                        </span>
                        <span className="sidebar-nav-label">{item.label}</span>
                        <span className="sidebar-nav-index">{item.index}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="sidebar-footer">
                <div className="sidebar-status-pill">
                  <span className="status-pulse-dot" aria-hidden="true" />
                  <span>{identity.statusLabel}</span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
