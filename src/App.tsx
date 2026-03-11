// src/App.tsx
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Landing from "./pages/Landing";
import Explore from "./pages/Explore";
import EraDetail from "./pages/EraDetail";
import Compare from "./pages/Compare";

// ─── Font injection ───────────────────────────────────────────────────────────
(() => {
  if (document.getElementById("utm-fonts")) return;
  const l = document.createElement("link");
  l.id = "utm-fonts"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:wght@400;700;900&family=Roboto:wght@300;400;500;700&family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&family=Orbitron:wght@400;700;900&family=JetBrains+Mono:wght@300;400;500;700&family=Unbounded:wght@300;400;700;900&display=swap";
  document.head.appendChild(l);
})();

// ─── Page transition wrapper ─────────────────────────────────────────────────
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ minHeight: "100vh" }}
    >
      {children}
    </motion.div>
  );
}

// ─── Animated routes ──────────────────────────────────────────────────────────
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Landing /></PageTransition>} />
        <Route path="/explore" element={<PageTransition><Explore /></PageTransition>} />
        <Route path="/era/:year" element={<PageTransition><EraDetail /></PageTransition>} />
        <Route path="/compare" element={<PageTransition><Compare /></PageTransition>} />
        <Route path="*" element={
          <PageTransition>
            <div style={{ minHeight: "100vh", background: "#000508", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, fontFamily: "'JetBrains Mono', monospace" }}>
              <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 48, fontWeight: 900, color: "rgba(255,255,255,0.08)" }}>404</div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, letterSpacing: "0.2em" }}>PAGE NOT FOUND</div>
              <a href="/" style={{ color: "#00fff5", fontSize: 11, letterSpacing: "0.15em", textDecoration: "none", border: "1px solid #00fff533", padding: "8px 20px", borderRadius: 8 }}>← RETURN HOME</a>
            </div>
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #000508; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        button { font-family: inherit; }
        a { color: inherit; }
      `}</style>
    </BrowserRouter>
  );
}
