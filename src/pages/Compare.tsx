// src/pages/Compare.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEraInterpolation, getEraAccent } from "../hooks/useEraInterpolation";
import { ERA_DATA } from "../data/eras";
import Navbar from "../components/Navbar";

const ERA_OPTIONS = [
  { year: 2010, label: "2010 — Skeuomorphic" },
  { year: 2015, label: "2015 — Material" },
  { year: 2020, label: "2020 — Glassmorphism" },
  { year: 2030, label: "2030 — Neural" },
];

// ─── Mini app preview for a given year ───────────────────────────────────────
function MiniApp({ year }: { year: number }) {
  const { tokens } = useEraInterpolation(year);
  const [liked, setLiked] = useState(false);
  const isGlossy = tokens.buttonStyle === "glossy";
  const isGlass = tokens.buttonStyle === "frosted";
  const isNeon = tokens.buttonStyle === "neon";

  return (
    <div style={{ width: "100%", height: "100%", background: tokens.bgColor, fontFamily: tokens.fontFamily, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden", transition: "background 0.4s" }}>
      {isGlass && <>
        <div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", background: `radial-gradient(circle, ${tokens.primaryColor}22 0%, transparent 70%)`, top: -50, right: -30, filter: "blur(35px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${tokens.accentColor}18 0%, transparent 70%)`, bottom: -20, left: 20, filter: "blur(25px)", pointerEvents: "none" }} />
      </>}
      {isNeon && <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${tokens.primaryColor}06 1px, transparent 1px), linear-gradient(90deg, ${tokens.primaryColor}06 1px, transparent 1px)`, backgroundSize: "28px 28px", pointerEvents: "none" }} />}

      {/* Nav */}
      <div style={{ height: 40, background: isGlossy ? "linear-gradient(180deg, #3a7fc1, #144d87)" : isGlass ? "rgba(255,255,255,0.04)" : isNeon ? "rgba(0,0,0,0.4)" : tokens.primaryColor, backdropFilter: isGlass ? "blur(20px)" : "none", borderBottom: `1px solid ${tokens.borderColor}`, boxShadow: isGlossy ? "0 3px 10px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.2)" : isGlass ? "none" : tokens.shadow, display: "flex", alignItems: "center", padding: "0 12px", gap: 7, flexShrink: 0 }}>
        <div style={{ width: 20, height: 20, borderRadius: isGlossy ? "50%" : isGlass ? "5px" : "3px", background: isNeon ? "transparent" : `linear-gradient(135deg, ${tokens.primaryColor}, ${tokens.secondaryColor})`, border: isNeon ? `1px solid ${tokens.primaryColor}` : "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", flexShrink: 0, boxShadow: isNeon ? `0 0 8px ${tokens.primaryColor}` : "none" }}>C</div>
        <span style={{ color: isNeon ? tokens.primaryColor : "#fff", fontSize: 12, fontWeight: 700, letterSpacing: isNeon ? "0.15em" : "0.01em", fontFamily: tokens.headingFont, textShadow: isNeon ? `0 0 8px ${tokens.primaryColor}` : isGlossy ? "0 1px 2px rgba(0,0,0,0.5)" : "none" }}>
          {isNeon ? "CONNECTIFY" : "Connectify"}
        </span>
        <div style={{ marginLeft: "auto", width: 20, height: 20, borderRadius: "50%", background: isNeon ? "transparent" : `linear-gradient(135deg, ${tokens.accentColor}, ${tokens.primaryColor})`, border: isNeon ? `1px solid ${tokens.accentColor}` : "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff" }}>
          {isNeon ? "◈" : "👤"}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 10, display: "flex", flexDirection: "column", gap: 8, overflowY: "auto" }}>
        {/* Card */}
        <div style={{ background: isGlass ? "rgba(255,255,255,0.05)" : isNeon ? tokens.surfaceColor : tokens.surfaceColor, backdropFilter: isGlass ? "blur(20px)" : "none", border: `1px solid ${tokens.borderColor}`, borderRadius: tokens.borderRadius, padding: "10px 12px", boxShadow: tokens.cardShadow, position: "relative", overflow: "hidden" }}>
          {isGlossy && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.15)" }} />}
          {isNeon && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, ${tokens.primaryColor}, transparent)` }} />}

          <div style={{ display: "flex", gap: 8, marginBottom: 7 }}>
            <div style={{ width: 28, height: 28, borderRadius: isGlossy ? "50%" : tokens.borderRadius, background: `linear-gradient(135deg, ${tokens.accentColor}, ${tokens.primaryColor})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0, boxShadow: isNeon ? `0 0 8px ${tokens.accentColor}44` : "none" }}>
              {isNeon ? "◈" : "👤"}
            </div>
            <div>
              <div style={{ color: isNeon ? tokens.accentColor : tokens.primaryColor, fontSize: 11, fontWeight: 600 }}>{isNeon ? "SARAH_K" : "Sarah K."}</div>
              <div style={{ color: tokens.mutedColor, fontSize: 9 }}>{isNeon ? "3 CYCLES AGO" : "Just now"}</div>
            </div>
          </div>
          <p style={{ color: tokens.textColor, fontSize: 10, lineHeight: 1.6, marginBottom: 8 }}>
            {year === 2010 ? "Just finished my portfolio! The leather texture sidebar took forever 🎨" : year === 2015 ? "Material Design is the design system that truly scales. Elevation = hierarchy." : year === 2020 ? "Glassmorphism + dark mode is the aesthetic of our generation ✨" : "Haptic interfaces reduce cognitive load by 60%. Body becomes the screen. ◈"}
          </p>

          <div style={{ display: "flex", gap: 5 }}>
            {(isNeon ? ["◈ SIGNAL", "◈ LINK"] : ["👍 Like", "💬 Comment"]).map((btn, i) => (
              <button
                key={btn}
                onClick={() => i === 0 && setLiked((l) => !l)}
                style={{ padding: "4px 10px", borderRadius: tokens.buttonRadius, border: isNeon ? `1px solid ${i === 0 && liked ? tokens.accentColor : tokens.borderColor}` : isGlossy ? "1px solid rgba(255,255,255,0.15)" : "none", background: i === 0 ? (isGlossy ? `linear-gradient(180deg, ${tokens.primaryColor}, ${tokens.secondaryColor})` : isNeon ? (liked ? `${tokens.accentColor}18` : "transparent") : isGlass ? `rgba(${tokens.primaryColor},0.15)` : tokens.primaryColor) : "transparent", color: i === 0 ? (isNeon ? (liked ? tokens.accentColor : tokens.mutedColor) : "#fff") : tokens.mutedColor, fontSize: 9, cursor: "pointer", transition: "all 0.15s", boxShadow: i === 0 && isGlossy ? "0 2px 6px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.2)" : "none", letterSpacing: isNeon ? "0.08em" : "0" }}
              >{btn}</button>
            ))}
          </div>
        </div>

        {/* Second mini card */}
        <div style={{ background: isGlass ? "rgba(255,255,255,0.03)" : isNeon ? `${tokens.primaryColor}08` : isGlossy ? "rgba(255,255,255,0.05)" : tokens.surfaceColor, border: `1px solid ${tokens.borderColor}`, borderRadius: tokens.borderRadius, padding: "8px 10px" }}>
          <div style={{ color: tokens.mutedColor, fontSize: 9, letterSpacing: isNeon ? "0.15em" : "0.03em", marginBottom: 4 }}>{isNeon ? "TRENDING SIGNALS" : "Trending Now"}</div>
          {(isNeon ? ["#neural-ux", "#ambient", "#haptic"] : ["#WebDesign", "#UITrends", "#Design"]).map((tag) => (
            <div key={tag} style={{ display: "inline-block", margin: "2px 3px", padding: "2px 7px", borderRadius: tokens.buttonRadius, background: `${tokens.primaryColor}18`, border: `1px solid ${tokens.borderColor}`, color: tokens.accentColor, fontSize: 9 }}>{tag}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Diff row ─────────────────────────────────────────────────────────────────
function DiffRow({ label, a, b, accentA, accentB }: { label: string; a: string; b: string; accentA: string; accentB: string }) {
  const same = a === b;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", gap: 8, alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ textAlign: "right" }}>
        <span style={{ color: same ? "rgba(255,255,255,0.25)" : accentA, fontSize: 10, fontFamily: "'JetBrains Mono'", wordBreak: "break-all" }}>{a}</span>
      </div>
      <div style={{ textAlign: "center" }}>
        <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, letterSpacing: "0.12em" }}>{label}</span>
      </div>
      <div>
        <span style={{ color: same ? "rgba(255,255,255,0.25)" : accentB, fontSize: 10, fontFamily: "'JetBrains Mono'", wordBreak: "break-all" }}>{b}</span>
      </div>
    </div>
  );
}

// ─── Main Compare page ────────────────────────────────────────────────────────
export default function Compare() {
  const [yearA, setYearA] = useState(2010);
  const [yearB, setYearB] = useState(2020);
  const accentA = getEraAccent(yearA);
  const accentB = getEraAccent(yearB);
  const { tokens: tokensA } = useEraInterpolation(yearA);
  const { tokens: tokensB } = useEraInterpolation(yearB);
  const navigate = useNavigate();

  const globalAccent = "#ffffff";

  return (
    <div style={{ minHeight: "100vh", background: "#000508", fontFamily: "'JetBrains Mono', monospace", paddingTop: 52 }}>
      <Navbar accent={globalAccent} />

      {/* Header */}
      <div style={{ padding: "48px 32px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, letterSpacing: "0.3em", marginBottom: 10 }}>SIDE BY SIDE COMPARISON</div>
          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(22px, 4vw, 44px)", fontWeight: 900, color: "#fff", lineHeight: 1.1, marginBottom: 10 }}>
            Compare any two eras
          </h1>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, lineHeight: 1.7 }}>
            See how the same Connectify app looks and feels across different design eras. Compare tokens, shadows, typography and interaction patterns.
          </p>
        </motion.div>
      </div>

      {/* Era selectors */}
      <div style={{ padding: "0 32px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 16, alignItems: "center" }}>
          {/* Selector A */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
            {ERA_OPTIONS.map(({ year, label }) => (
              <button key={year} onClick={() => setYearA(year)}
                style={{ padding: "10px 6px", borderRadius: 8, border: `1px solid ${yearA === year ? accentA : "rgba(255,255,255,0.07)"}`, background: yearA === year ? `${accentA}12` : "rgba(255,255,255,0.02)", cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}>
                <div style={{ color: yearA === year ? accentA : "rgba(255,255,255,0.3)", fontFamily: "'Orbitron', sans-serif", fontSize: 12, fontWeight: 700 }}>{year}</div>
              </button>
            ))}
          </div>

          {/* VS */}
          <div style={{ textAlign: "center", padding: "0 8px" }}>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14, fontWeight: 900, color: "rgba(255,255,255,0.12)", letterSpacing: "0.2em" }}>VS</div>
          </div>

          {/* Selector B */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
            {ERA_OPTIONS.map(({ year, label }) => (
              <button key={year} onClick={() => setYearB(year)}
                style={{ padding: "10px 6px", borderRadius: 8, border: `1px solid ${yearB === year ? accentB : "rgba(255,255,255,0.07)"}`, background: yearB === year ? `${accentB}12` : "rgba(255,255,255,0.02)", cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}>
                <div style={{ color: yearB === year ? accentB : "rgba(255,255,255,0.3)", fontFamily: "'Orbitron', sans-serif", fontSize: 12, fontWeight: 700 }}>{year}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Side by side preview */}
      <div style={{ padding: "0 32px 32px", maxWidth: 1100, margin: "0 auto" }}>
        <AnimatePresence mode="wait">
          <motion.div key={`${yearA}-${yearB}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="compare-grid">

            {/* Preview A */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: accentA, fontFamily: "'Orbitron', sans-serif", fontSize: 13, fontWeight: 700 }}>{yearA}</div>
                <button onClick={() => navigate(`/era/${yearA}`)}
                  style={{ background: "transparent", border: `1px solid ${accentA}33`, borderRadius: 6, padding: "3px 10px", color: accentA, fontSize: 9, cursor: "pointer", letterSpacing: "0.1em" }}>DEEP DIVE →</button>
              </div>
              <div style={{ height: 400, borderRadius: 14, overflow: "hidden", border: `2px solid ${accentA}30`, boxShadow: `0 0 30px ${accentA}12` }}>
                <MiniApp year={yearA} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{ERA_DATA[yearA].tagline}</div>
            </div>

            {/* Preview B */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: accentB, fontFamily: "'Orbitron', sans-serif", fontSize: 13, fontWeight: 700 }}>{yearB}</div>
                <button onClick={() => navigate(`/era/${yearB}`)}
                  style={{ background: "transparent", border: `1px solid ${accentB}33`, borderRadius: 6, padding: "3px 10px", color: accentB, fontSize: 9, cursor: "pointer", letterSpacing: "0.1em" }}>DEEP DIVE →</button>
              </div>
              <div style={{ height: 400, borderRadius: 14, overflow: "hidden", border: `2px solid ${accentB}30`, boxShadow: `0 0 30px ${accentB}12` }}>
                <MiniApp year={yearB} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}>{ERA_DATA[yearB].tagline}</div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Token diff table */}
        <div style={{ marginTop: 32, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "24px 28px" }}>
          <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, letterSpacing: "0.3em", marginBottom: 20 }}>TOKEN DIFF</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", gap: 8, marginBottom: 8 }}>
            <div style={{ textAlign: "right", color: accentA, fontFamily: "'Orbitron', sans-serif", fontSize: 11, fontWeight: 700 }}>{yearA}</div>
            <div />
            <div style={{ color: accentB, fontFamily: "'Orbitron', sans-serif", fontSize: 11, fontWeight: 700 }}>{yearB}</div>
          </div>
          <DiffRow label="PRIMARY" a={tokensA.primaryColor} b={tokensB.primaryColor} accentA={accentA} accentB={accentB} />
          <DiffRow label="BACKGROUND" a={tokensA.bgColor} b={tokensB.bgColor} accentA={accentA} accentB={accentB} />
          <DiffRow label="RADIUS" a={tokensA.borderRadius} b={tokensB.borderRadius} accentA={accentA} accentB={accentB} />
          <DiffRow label="BUTTON" a={tokensA.buttonStyle} b={tokensB.buttonStyle} accentA={accentA} accentB={accentB} />
          <DiffRow label="NAV" a={tokensA.navStyle} b={tokensB.navStyle} accentA={accentA} accentB={accentB} />
          <DiffRow label="FONT" a={tokensA.fontFamily.split(",")[0].replace(/'/g, "")} b={tokensB.fontFamily.split(",")[0].replace(/'/g, "")} accentA={accentA} accentB={accentB} />
          <DiffRow label="FONT SIZE" a={tokensA.fontSize} b={tokensB.fontSize} accentA={accentA} accentB={accentB} />
          <DiffRow label="LETTER-SPACING" a={tokensA.letterSpacing} b={tokensB.letterSpacing} accentA={accentA} accentB={accentB} />
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .compare-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
