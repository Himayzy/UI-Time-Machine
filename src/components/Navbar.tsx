// src/components/Navbar.tsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  accent?: string;
}

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Explore", path: "/explore" },
  { label: "Compare", path: "/compare" },
  { label: "2010", path: "/era/2010" },
  { label: "2015", path: "/era/2015" },
  { label: "2020", path: "/era/2020" },
  { label: "2030", path: "/era/2030" },
];

export default function Navbar({ accent = "#00fff5" }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
          height: 52,
          background: "rgba(0,0,0,0.82)",
          backdropFilter: "blur(24px)",
          borderBottom: `1px solid ${accent}18`,
          display: "flex", alignItems: "center",
          padding: "0 24px",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", flexShrink: 0 }}
        >
          <motion.div
            animate={{ background: accent, boxShadow: `0 0 12px ${accent}88` }}
            transition={{ duration: 0.5 }}
            style={{ width: 26, height: 26, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}
          >⏱</motion.div>
          <motion.span
            animate={{ color: accent }}
            transition={{ duration: 0.5 }}
            style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 11, letterSpacing: "0.25em", fontWeight: 700 }}
          >UI TIME MACHINE</motion.span>
        </div>

        {/* Desktop links */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 2, alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                style={{
                  padding: "5px 12px", borderRadius: 6, border: "none",
                  background: isActive ? `${accent}18` : "transparent",
                  color: isActive ? accent : "rgba(255,255,255,0.45)",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10, letterSpacing: "0.1em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  borderBottom: isActive ? `1px solid ${accent}` : "1px solid transparent",
                }}
              >{link.label}</button>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ marginLeft: "auto", background: "transparent", border: "none", color: accent, fontSize: 18, cursor: "pointer", padding: 4 }}
          className="mobile-menu-btn"
        >{menuOpen ? "✕" : "☰"}</button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed", top: 52, left: 0, right: 0, zIndex: 299,
              background: "rgba(0,0,0,0.95)", backdropFilter: "blur(24px)",
              borderBottom: `1px solid ${accent}18`,
              padding: "12px 0",
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => { navigate(link.path); setMenuOpen(false); }}
                style={{
                  display: "block", width: "100%", padding: "12px 24px", textAlign: "left",
                  background: location.pathname === link.path ? `${accent}10` : "transparent",
                  border: "none",
                  color: location.pathname === link.path ? accent : "rgba(255,255,255,0.5)",
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.1em",
                  cursor: "pointer",
                  borderLeft: location.pathname === link.path ? `2px solid ${accent}` : "2px solid transparent",
                }}
              >{link.label}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
