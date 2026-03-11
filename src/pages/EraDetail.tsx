// src/pages/EraDetail.tsx
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ERA_DATA } from "../data/eras";
import { getEraAccent } from "../hooks/useEraInterpolation";
import Navbar from "../components/Navbar";

const STAGGER = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const FADE_UP = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function EraDetail() {
  const { year } = useParams<{ year: string }>();
  const navigate = useNavigate();
  const yearNum = Number(year);
  const era = ERA_DATA[yearNum];
  const accent = getEraAccent(yearNum);

  if (!era) return (
    <div style={{ minHeight: "100vh", background: "#000508", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "'JetBrains Mono'" }}>
      Era not found. <button onClick={() => navigate("/explore")} style={{ color: accent, background: "transparent", border: "none", cursor: "pointer", marginLeft: 8 }}>← Back</button>
    </div>
  );

  const allYears = [2010, 2015, 2020, 2030];
  const currentIdx = allYears.indexOf(yearNum);
  const prevYear = allYears[currentIdx - 1];
  const nextYear = allYears[currentIdx + 1];

  return (
    <div style={{ minHeight: "100vh", background: "#000508", fontFamily: "'JetBrains Mono', monospace", paddingTop: 52 }}>
      <Navbar accent={accent} />

      {/* Hero section */}
      <div style={{ position: "relative", overflow: "hidden", padding: "64px 32px 48px", borderBottom: `1px solid ${accent}15` }}>
        {/* BG text */}
        <div style={{ position: "absolute", bottom: -20, right: -10, fontFamily: era.headFont, fontSize: "clamp(60px, 10vw, 140px)", fontWeight: 900, color: `${accent}06`, lineHeight: 1, userSelect: "none", pointerEvents: "none", letterSpacing: "-0.02em" }}>{era.name.split(" ")[0].toUpperCase()}</div>

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <button onClick={() => navigate("/explore")} style={{ color: "rgba(255,255,255,0.3)", background: "transparent", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 10, letterSpacing: "0.1em" }}>← EXPLORE</button>
              <div style={{ width: 1, height: 14, background: "rgba(255,255,255,0.1)" }} />
              <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 10, letterSpacing: "0.2em" }}>ERA {allYears.indexOf(yearNum) + 1} OF 4</span>
            </div>

            <motion.div animate={{ color: accent }} transition={{ duration: 0.5 }}
              style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.01em", marginBottom: 6 }}>
              {era.year}
            </motion.div>
            <h1 style={{ fontFamily: era.headFont, fontSize: "clamp(20px, 3.5vw, 36px)", color: "#fff", fontWeight: 700, marginBottom: 14, letterSpacing: "-0.01em" }}>{era.name}</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.75, maxWidth: 620 }}>{era.description}</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "48px 32px" }}>
        <motion.div variants={STAGGER} initial="hidden" animate="show" style={{ display: "flex", flexDirection: "column", gap: 40 }}>

          {/* Design Principles */}
          <motion.section variants={FADE_UP}>
            <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, letterSpacing: "0.3em", marginBottom: 20 }}>DESIGN PRINCIPLES</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }} className="era-grid">
              {era.principles.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ padding: "20px 22px", borderRadius: 12, border: `1px solid ${accent}18`, background: `${accent}05`, position: "relative", overflow: "hidden" }}
                >
                  <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(180deg, ${accent}, transparent)` }} />
                  <div style={{ color: accent, fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{p.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, lineHeight: 1.7 }}>{p.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Real Products */}
          <motion.section variants={FADE_UP}>
            <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, letterSpacing: "0.3em", marginBottom: 20 }}>REAL PRODUCTS OF THIS ERA</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {era.realProducts.map((product, i) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.45 }}
                  style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", borderRadius: 10, border: `1px solid rgba(255,255,255,0.06)`, background: "rgba(255,255,255,0.02)", cursor: "default" }}
                >
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: `${accent}15`, border: `1px solid ${accent}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                    {i === 0 ? "🏆" : i === 1 ? "📱" : "✦"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#fff", fontSize: 14, fontWeight: 600, fontFamily: "'Syne', sans-serif", marginBottom: 3 }}>{product.name}</div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, lineHeight: 1.5 }}>{product.description}</div>
                  </div>
                  <motion.div animate={{ color: accent }} style={{ fontSize: 18, opacity: 0.4 }}>→</motion.div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Design tokens reference */}
          <motion.section variants={FADE_UP}>
            <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, letterSpacing: "0.3em", marginBottom: 20 }}>DESIGN TOKEN REFERENCE</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }} className="token-grid">
              {[
                { label: "Primary Color", value: era.tokens.primaryColor, isColor: true },
                { label: "Background", value: era.tokens.bgColor, isColor: true },
                { label: "Border Radius", value: era.tokens.borderRadius },
                { label: "Button Style", value: era.tokens.buttonStyle },
                { label: "Nav Style", value: era.tokens.navStyle },
                { label: "Font Family", value: era.tokens.fontFamily.split(",")[0].replace(/'/g, "") },
                { label: "Shadow Depth", value: era.tokens.cardShadow.split(",")[0] },
                { label: "Letter Spacing", value: era.tokens.letterSpacing },
                { label: "Font Size Base", value: era.tokens.fontSize },
              ].map((token) => (
                <div key={token.label} style={{ padding: "12px 14px", borderRadius: 8, border: `1px solid rgba(255,255,255,0.06)`, background: "rgba(255,255,255,0.02)" }}>
                  <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 9, letterSpacing: "0.1em", marginBottom: 6 }}>{token.label}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {token.isColor && <div style={{ width: 14, height: 14, borderRadius: 3, background: token.value as string, flexShrink: 0 }} />}
                    <span style={{ color: accent, fontSize: 11, fontWeight: 600, wordBreak: "break-all" }}>{token.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* CTA row */}
          <motion.section variants={FADE_UP}>
            <div style={{ display: "flex", gap: 10, justifyContent: "space-between", alignItems: "center", padding: "24px 28px", borderRadius: 14, border: `1px solid ${accent}18`, background: `${accent}06` }}>
              <div>
                <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 9, letterSpacing: "0.2em", marginBottom: 4 }}>WANT TO SEE IT LIVE?</div>
                <div style={{ color: "#fff", fontSize: 14, fontFamily: "'Syne', sans-serif", fontWeight: 600 }}>Explore {era.year} on the interactive timeline</div>
              </div>
              <button onClick={() => navigate(`/explore`)}
                style={{ padding: "11px 24px", borderRadius: 10, border: `1px solid ${accent}`, background: `${accent}12`, color: accent, fontFamily: "'JetBrains Mono'", fontSize: 11, letterSpacing: "0.15em", cursor: "pointer", whiteSpace: "nowrap" }}>
                OPEN TIMELINE →
              </button>
            </div>
          </motion.section>

          {/* Prev / Next navigation */}
          <motion.div variants={FADE_UP} style={{ display: "flex", justifyContent: "space-between", paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            {prevYear ? (
              <button onClick={() => navigate(`/era/${prevYear}`)}
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "10px 18px", color: "rgba(255,255,255,0.4)", fontSize: 11, cursor: "pointer", letterSpacing: "0.1em" }}>
                ← {prevYear} · {ERA_DATA[prevYear].name}
              </button>
            ) : <div />}
            {nextYear ? (
              <button onClick={() => navigate(`/era/${nextYear}`)}
                style={{ background: "transparent", border: `1px solid ${getEraAccent(nextYear)}44`, borderRadius: 8, padding: "10px 18px", color: getEraAccent(nextYear), fontSize: 11, cursor: "pointer", letterSpacing: "0.1em" }}>
                {nextYear} · {ERA_DATA[nextYear].name} →
              </button>
            ) : <div />}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .era-grid { grid-template-columns: 1fr !important; }
          .token-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
