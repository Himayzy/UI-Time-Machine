// src/pages/Landing.tsx
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ERAS = [
  { year: "2010", yearInt: 2010, era: "01 / 04", name: "Skeuomorphic Web",  tagline: "Design mimicked the physical world.", sub: "Leather, chrome, glass. The web felt tangible — because it had to.", accent: "#5dade2", headFont: "'Bebas Neue', sans-serif",   transitionWord: "EVOLVING"    },
  { year: "2015", yearInt: 2015, era: "02 / 04", name: "Material Design",    tagline: "Design became a universal language.", sub: "Elevation. Motion. Grid. Google gave the touchscreen era its grammar.", accent: "#1976d2", headFont: "'Unbounded', sans-serif",   transitionWord: "SHIFTING"    },
  { year: "2020", yearInt: 2020, era: "03 / 04", name: "Glassmorphism",      tagline: "Design became emotional.", sub: "Blur, depth, gradient noise. UI became identity. SaaS became art.", accent: "#8b5cf6", headFont: "'Syne', sans-serif",          transitionWord: "DISSOLVING"  },
  { year: "2030", yearInt: 2030, era: "04 / 04", name: "Neural Interface",   tagline: "Design disappeared.", sub: "Screens dissolved into ambient intelligence. UI became invisible.", accent: "#00fff5", headFont: "'Orbitron', sans-serif",     transitionWord: "TRANSCENDING"},
];

// ─── Custom Cursor ────────────────────────────────────────────────────────────
function CustomCursor({ color, idx }: { color: string; idx: number }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);
  const mouse    = useRef({ x: 0, y: 0 });
  const smooth   = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMove);
    let raf: number;
    const tick = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.12;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.12;
      if (outerRef.current) outerRef.current.style.transform = `translate(${smooth.current.x - 20}px,${smooth.current.y - 20}px)`;
      if (dotRef.current)   dotRef.current.style.transform   = `translate(${mouse.current.x - 3}px,${mouse.current.y - 3}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  const shapes = [
    <div style={{ width: 40, height: 40, borderRadius: "50%", border: `1.5px solid ${color}`, boxShadow: `0 0 10px ${color}44` }} />,
    <div style={{ width: 40, height: 40, border: `2px solid ${color}`, boxShadow: `0 3px 10px ${color}55` }} />,
    <div style={{ width: 40, height: 40, borderRadius: "50%", border: `1px solid ${color}99`, background: `${color}08` }} />,
    <div style={{ width: 40, height: 40, position: "relative" }}>
      <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, background: color, boxShadow: `0 0 6px ${color}` }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: 1, background: color, boxShadow: `0 0 6px ${color}` }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 6, height: 6, borderRadius: "50%", background: color, transform: "translate(-50%,-50%)", boxShadow: `0 0 10px ${color}` }} />
    </div>,
  ];

  return (
    <>
      <div ref={outerRef} style={{ position: "fixed", top: 0, left: 0, zIndex: 9999, pointerEvents: "none" }}>
        <motion.div key={idx} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.25 }}>{shapes[idx]}</motion.div>
      </div>
      <div ref={dotRef} style={{ position: "fixed", top: 0, left: 0, zIndex: 10000, pointerEvents: "none", width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
    </>
  );
}

// ─── Cinematic Intro ──────────────────────────────────────────────────────────
function CinematicIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const ts = [700, 1600, 2600];
    const timers = ts.map((t, i) => setTimeout(() => setPhase(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 4 ? 0 : 1 }}
      transition={{ duration: 0.9 }}
      onAnimationComplete={() => { if (phase === 4) onComplete(); }}
      // ✅ NO cursor:"none" here — native cursor shows during intro
      style={{ position: "fixed", inset: 0, zIndex: 1000, background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,0.01) 2px,rgba(255,255,255,0.01) 4px)", pointerEvents: "none" }} />

      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.8em", y: 10 }}
            animate={{ opacity: 1, letterSpacing: "0.12em", y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(28px,7vw,78px)", fontWeight: 900, color: "#fff", textAlign: "center", lineHeight: 1 }}
          >UI TIME MACHINE</motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "clamp(9px,1.3vw,13px)", color: "rgba(255,255,255,0.3)", letterSpacing: "0.3em", marginTop: 18, textAlign: "center" }}
          >A JOURNEY THROUGH WEB DESIGN EVOLUTION · 2010 → 2030</motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ marginTop: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}
          >
            <motion.button
              onClick={() => setPhase(4)}
              whileHover={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.65)" }}
              style={{ padding: "14px 52px", border: "1px solid rgba(255,255,255,0.28)", background: "transparent", color: "#fff", fontFamily: "'Orbitron',sans-serif", fontSize: 12, letterSpacing: "0.3em", cursor: "pointer", transition: "all 0.3s" }}
            >SCROLL THE ERAS</motion.button>

            <motion.button
              onClick={() => navigate("/explore")}
              whileHover={{ borderColor: "rgba(0,255,245,0.5)", color: "#00fff5" }}
              style={{ padding: "10px 40px", border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "rgba(255,255,255,0.4)", fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: "0.2em", cursor: "pointer", transition: "all 0.3s" }}
            >OR JUMP TO TIMELINE EXPLORER →</motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Era Flash ────────────────────────────────────────────────────────────────
function EraFlash({ active, word, color }: { active: boolean; word: string; color: string }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 0.65, times: [0, 0.15, 0.65, 1] }}
          style={{ position: "fixed", inset: 0, zIndex: 500, pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.9)" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.4, letterSpacing: "0.5em" }}
            animate={{ opacity: [0, 1, 1, 0], scale: [1.4, 1, 1, 0.85], letterSpacing: ["0.5em", "0.18em", "0.18em", "0em"] }}
            transition={{ duration: 0.65, times: [0, 0.2, 0.7, 1] }}
            style={{ fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(22px,5vw,54px)", fontWeight: 900, color, textShadow: `0 0 40px ${color},0 0 80px ${color}44` }}
          >{word}</motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Era 2010 ─────────────────────────────────────────────────────────────────
function Era2010() {
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg,#0a2035 0%,#1a4f78 50%,#0d2b45 100%)", fontFamily: "'Playfair Display',serif", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 80, left: 30, fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(50px,9vw,110px)", color: "rgba(255,255,255,0.04)", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>SKEUOMORPHIC</div>
      <div style={{ background: "linear-gradient(180deg,#3a7fc1 0%,#1a5c99 40%,#144d87 100%)", height: 50, display: "flex", alignItems: "center", padding: "0 18px", boxShadow: "0 3px 12px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.2)", flexShrink: 0, gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(145deg,#5ba8e0,#2471a3)", border: "2px solid rgba(255,255,255,0.25)", boxShadow: "0 2px 6px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🌐</div>
        <span style={{ color: "#fff", fontSize: 17, fontWeight: "bold", textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>Connectify</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 3 }}>
          {["Home","Profile","Friends","Messages"].map(item => (
            <div key={item} style={{ padding: "4px 9px", borderRadius: 3, fontSize: 10, color: "rgba(255,255,255,0.85)", background: "linear-gradient(180deg,rgba(255,255,255,0.1) 0%,rgba(0,0,0,0.1) 100%)", border: "1px solid rgba(255,255,255,0.1)" }}>{item}</div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ width: 185, background: "linear-gradient(180deg,#0f3355 0%,#0a2035 100%)", borderRight: "1px solid rgba(255,255,255,0.05)", padding: 9, display: "flex", flexDirection: "column", gap: 7, flexShrink: 0 }}>
          <div style={{ background: "linear-gradient(180deg,#18497a 0%,#112e52 100%)", border: "1px solid rgba(74,159,212,0.38)", borderRadius: 6, padding: 10, textAlign: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.1)" }}>
            <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#e67e22,#c0392b)", border: "3px solid rgba(255,255,255,0.2)", margin: "0 auto 7px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19 }}>👤</div>
            <div style={{ color: "#d6eaf8", fontSize: 12, fontWeight: "bold" }}>Alex Johnson</div>
            <div style={{ color: "#4a7a9b", fontSize: 10, marginTop: 2 }}>243 friends</div>
          </div>
          {[["🏠","News Feed"],["👥","Friends (12)"],["📸","Photos"],["🎮","Games"],["📬","Messages"]].map(([icon,label]) => (
            <div key={label as string} style={{ padding: "6px 9px", display: "flex", gap: 7, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.03)", color: "#a8c8e0", fontSize: 11 }}><span>{icon}</span><span>{label}</span></div>
          ))}
        </div>
        <div style={{ flex: 1, padding: 11, display: "flex", flexDirection: "column", gap: 9, overflowY: "auto" }}>
          {[
            { color: "#8e44ad", name: "Sarah K.", time: "5m ago",  text: "Just finished my portfolio! The leather texture sidebar took forever but totally worth it 🎨" },
            { color: "#27ae60", name: "Mike T.",  time: "52m ago", text: "iPhone 4 retina display is unreal. This changes everything about mobile web design." },
            { color: "#e67e22", name: "Priya S.", time: "2h ago",  text: "CSS3 gradients + box-shadow + border-radius. The web is finally what we dreamed of." },
          ].map((post, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              style={{ background: "linear-gradient(180deg,#1c5988 0%,#154d7a 100%)", border: "1px solid rgba(74,159,212,0.28)", borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.07)" }}>
              <div style={{ padding: "11px 13px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 7 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${post.color},${post.color}88)`, border: "2px solid rgba(255,255,255,0.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>👤</div>
                  <div><div style={{ color: "#5dade2", fontWeight: "bold", fontSize: 12 }}>{post.name}</div><div style={{ color: "#3d6680", fontSize: 10 }}>{post.time}</div></div>
                </div>
                <p style={{ color: "#c8dff0", fontSize: 12, lineHeight: 1.65 }}>{post.text}</p>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", background: "rgba(0,0,0,0.15)", padding: "6px 13px", display: "flex", gap: 5 }}>
                {["👍 Like","💬 Comment","↗ Share"].map(btn => (
                  <button key={btn} style={{ padding: "5px 10px", borderRadius: 3, fontSize: 10, cursor: "pointer", background: "linear-gradient(180deg,rgba(255,255,255,0.08) 0%,rgba(0,0,0,0.1) 100%)", border: "1px solid rgba(255,255,255,0.1)", color: "#85c1e9", boxShadow: "0 1px 3px rgba(0,0,0,0.3)" }}>{btn}</button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Era 2015 ─────────────────────────────────────────────────────────────────
function Era2015() {
  const [ripples, setRipples] = useState<{id:number;x:number;y:number;k:string}[]>([]);
  const [tab, setTab] = useState("home");
  const ripple = (e: React.MouseEvent<HTMLElement>, k: string) => {
    const r = e.currentTarget.getBoundingClientRect(); const id = Date.now();
    setRipples(p => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top, k }]);
    setTimeout(() => setRipples(p => p.filter(r => r.id !== id)), 650);
  };
  return (
    <div style={{ fontFamily: "'Roboto',sans-serif", background: "#eceff1", width: "100%", height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      <div style={{ position: "absolute", bottom: 50, right: -15, fontFamily: "'Unbounded',sans-serif", fontSize: "clamp(55px,9vw,115px)", fontWeight: 900, color: "rgba(21,101,192,0.055)", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>MATERIAL</div>
      <div style={{ background: "#1565c0", height: 56, display: "flex", alignItems: "center", padding: "0 18px", boxShadow: "0 4px 5px rgba(0,0,0,0.18),0 1px 10px rgba(0,0,0,0.14)", zIndex: 10, flexShrink: 0 }}>
        <span style={{ fontSize: 22, color: "rgba(255,255,255,0.87)", marginRight: 13 }}>☰</span>
        <span style={{ color: "#fff", fontSize: 19, fontWeight: 500, flex: 1 }}>Connectify</span>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#f44336", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>A</div>
      </div>
      <div style={{ background: "#1565c0", display: "flex", flexShrink: 0 }}>
        {[["home","🏠","HOME"],["explore","🔍","EXPLORE"],["connect","👥","CONNECT"],["me","👤","PROFILE"]].map(([id,icon,label]) => (
          <div key={id} onClick={(e) => { setTab(id as string); ripple(e, id as string); }} style={{ flex:1,padding:"9px 0",textAlign:"center",cursor:"pointer",position:"relative",overflow:"hidden",borderBottom:tab===id?"3px solid #fff":"3px solid transparent",opacity:tab===id?1:0.6 }}>
            <div style={{ fontSize: 17 }}>{icon}</div>
            <div style={{ fontSize: 9, fontWeight: 500, color: "#fff", letterSpacing: 1.4, marginTop: 1 }}>{label}</div>
            {ripples.filter(r=>r.k===id).map(r=><span key={r.id} style={{ position:"absolute",left:r.x-50,top:r.y-50,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,0.22)",animation:"ripple 0.65s linear",pointerEvents:"none" }}/>)}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        <div style={{ maxWidth: 540, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#fff", borderRadius: 2, boxShadow: "0 2px 2px rgba(0,0,0,0.14),0 3px 1px rgba(0,0,0,0.12),0 1px 5px rgba(0,0,0,0.2)", overflow: "hidden" }}>
            <div style={{ height: 90, background: "linear-gradient(135deg,#1565c0,#0d47a1)", position: "relative" }}>
              <div style={{ position: "absolute", bottom: -28, left: 18 }}>
                <div style={{ width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg,#f44336,#e91e63)", border: "4px solid #fff", boxShadow: "0 4px 8px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>👤</div>
              </div>
            </div>
            <div style={{ padding: "36px 18px 14px" }}>
              <div style={{ fontSize: 19, fontWeight: 500, color: "#212121" }}>Alex Johnson</div>
              <div style={{ fontSize: 13, color: "#757575", marginTop: 2 }}>Product Designer · 243 connections</div>
              <div style={{ display: "flex", gap: 7, marginTop: 13 }}>
                <button onClick={(e)=>ripple(e,"follow")} style={{ padding:"8px 20px",borderRadius:2,fontSize:12,fontWeight:500,cursor:"pointer",background:"#1565c0",color:"#fff",border:"none",letterSpacing:1.2,position:"relative",overflow:"hidden",boxShadow:"0 2px 5px rgba(0,0,0,0.2)" }}>
                  FOLLOW {ripples.filter(r=>r.k==="follow").map(r=><span key={r.id} style={{ position:"absolute",left:r.x-60,top:r.y-60,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.28)",animation:"ripple 0.65s linear",pointerEvents:"none" }}/>)}
                </button>
                <button onClick={(e)=>ripple(e,"msg")} style={{ padding:"8px 20px",borderRadius:2,fontSize:12,fontWeight:500,cursor:"pointer",background:"transparent",color:"#1565c0",border:"2px solid #1565c0",letterSpacing:1.2,position:"relative",overflow:"hidden" }}>
                  MESSAGE {ripples.filter(r=>r.k==="msg").map(r=><span key={r.id} style={{ position:"absolute",left:r.x-60,top:r.y-60,width:120,height:120,borderRadius:"50%",background:"rgba(21,101,192,0.1)",animation:"ripple 0.65s linear",pointerEvents:"none" }}/>)}
                </button>
              </div>
            </div>
          </div>
          {[{color:"#4caf50",i:"S",name:"Sarah K.",time:"Just now",text:"Material Design is the design language that scales. From watch to TV — one system. This changes everything."},{color:"#ff9800",i:"M",name:"Mike T.",time:"2h ago",text:"The FAB button is genius. One primary action, always reachable, perfectly placed. Simplicity through constraint."}].map((post,idx)=>(
            <motion.div key={idx} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} transition={{delay:idx*0.07}}
              style={{ background:"#fff",borderRadius:2,boxShadow:"0 2px 2px rgba(0,0,0,0.14),0 3px 1px rgba(0,0,0,0.12),0 1px 5px rgba(0,0,0,0.2)",overflow:"hidden" }}>
              <div style={{ padding:"13px 14px 9px" }}>
                <div style={{ display:"flex",alignItems:"center",gap:11,marginBottom:9 }}>
                  <div style={{ width:40,height:40,borderRadius:"50%",background:post.color,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:15,flexShrink:0 }}>{post.i}</div>
                  <div><div style={{ fontWeight:500,fontSize:13,color:"#212121" }}>{post.name}</div><div style={{ fontSize:11,color:"#9e9e9e" }}>{post.time}</div></div>
                </div>
                <p style={{ fontSize:13,color:"#424242",lineHeight:1.65 }}>{post.text}</p>
              </div>
              <div style={{ borderTop:"1px solid #f5f5f5",padding:"4px 7px",display:"flex" }}>
                {[["👍","24"],["💬","8"],["↗","Share"]].map(([ic,lbl])=>(
                  <button key={lbl} onClick={(e)=>ripple(e,`${lbl}${idx}`)} style={{ padding:"6px 11px",border:"none",background:"transparent",color:"#757575",fontSize:11,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:4,position:"relative",overflow:"hidden",borderRadius:2 }}>
                    <span style={{ fontSize:14 }}>{ic}</span>{lbl}
                    {ripples.filter(r=>r.k===`${lbl}${idx}`).map(r=><span key={r.id} style={{ position:"absolute",left:r.x-25,top:r.y-25,width:50,height:50,borderRadius:"50%",background:"rgba(0,0,0,0.06)",animation:"ripple 0.65s linear",pointerEvents:"none" }}/>)}
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <button onClick={(e)=>ripple(e,"fab")} style={{ position:"fixed",bottom:75,right:26,width:56,height:56,borderRadius:"50%",background:"#f44336",border:"none",color:"#fff",fontSize:26,cursor:"pointer",boxShadow:"0 6px 10px rgba(0,0,0,0.2),0 1px 18px rgba(0,0,0,0.12)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",zIndex:20 }}>
        + {ripples.filter(r=>r.k==="fab").map(r=><span key={r.id} style={{ position:"absolute",left:r.x-50,top:r.y-50,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,0.28)",animation:"ripple 0.65s linear",pointerEvents:"none" }}/>)}
      </button>
      <style>{`@keyframes ripple{0%{transform:scale(0);opacity:1;}100%{transform:scale(4);opacity:0;}}`}</style>
    </div>
  );
}

// ─── Era 2020 ─────────────────────────────────────────────────────────────────
function Era2020() {
  const [nav, setNav] = useState("dashboard");
  return (
    <div style={{ fontFamily:"'DM Sans',sans-serif",width:"100%",height:"100%",display:"flex",background:"linear-gradient(135deg,#0f0c29 0%,#302b63 50%,#24243e 100%)",position:"relative",overflow:"hidden" }}>
      {[{w:480,h:480,c:"rgba(139,92,246,0.2)",t:-140,r:-70,bl:65},{w:330,h:330,c:"rgba(236,72,153,0.15)",b:-70,l:80,bl:52}].map((o,i)=>(
        <div key={i} style={{ position:"absolute",width:o.w,height:o.h,borderRadius:"50%",background:`radial-gradient(circle,${o.c} 0%,transparent 70%)`,top:o.t,bottom:o.b,left:o.l,right:o.r,filter:`blur(${o.bl}px)`,pointerEvents:"none" }}/>
      ))}
      <div style={{ position:"absolute",bottom:45,left:-8,fontFamily:"'Syne',sans-serif",fontSize:"clamp(52px,8vw,105px)",fontWeight:800,color:"rgba(139,92,246,0.065)",lineHeight:1,userSelect:"none",pointerEvents:"none" }}>GLASSMORPHISM</div>
      <div style={{ width:205,flexShrink:0,padding:"16px 9px",background:"rgba(255,255,255,0.03)",backdropFilter:"blur(20px)",borderRight:"1px solid rgba(255,255,255,0.07)",display:"flex",flexDirection:"column",gap:3,position:"relative",zIndex:1 }}>
        <div style={{ display:"flex",alignItems:"center",gap:9,padding:"5px 10px",marginBottom:13 }}>
          <div style={{ width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#8b5cf6,#6d28d9)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(139,92,246,0.5)",fontSize:14 }}>✦</div>
          <span style={{ color:"#f8fafc",fontWeight:700,fontSize:15,fontFamily:"'Syne',sans-serif" }}>Connectify</span>
        </div>
        {[["dashboard","📊","Dashboard"],["feed","🏠","Feed"],["community","👥","Community"],["messages","💬","Messages"],["analytics","📈","Analytics"]].map(([id,icon,label])=>(
          <button key={id} onClick={()=>setNav(id as string)} style={{ display:"flex",alignItems:"center",gap:8,padding:"9px 11px",borderRadius:9,cursor:"pointer",border:"none",textAlign:"left",background:nav===id?"rgba(139,92,246,0.16)":"transparent",borderLeft:`3px solid ${nav===id?"#8b5cf6":"transparent"}`,color:nav===id?"#c4b5fd":"#64748b",fontSize:13,fontWeight:nav===id?500:400,transition:"all 0.15s",width:"100%" }}>
            <span style={{ fontSize:14 }}>{icon}</span><span>{label}</span>
          </button>
        ))}
        <div style={{ marginTop:"auto",padding:10,borderRadius:10,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",display:"flex",alignItems:"center",gap:8 }}>
          <div style={{ width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#ec4899,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0 }}>👤</div>
          <div><div style={{ color:"#f1f5f9",fontSize:12,fontWeight:500 }}>Alex Johnson</div><div style={{ color:"#475569",fontSize:10 }}>Pro · 24.8K</div></div>
        </div>
      </div>
      <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden",position:"relative",zIndex:1 }}>
        <div style={{ padding:"11px 18px",borderBottom:"1px solid rgba(255,255,255,0.05)",display:"flex",alignItems:"center",gap:11,flexShrink:0 }}>
          <div style={{ flex:1 }}><div style={{ color:"#475569",fontSize:10 }}>Dashboard</div><div style={{ color:"#f1f5f9",fontSize:15,fontWeight:700,fontFamily:"'Syne',sans-serif" }}>Good morning, Alex ✨</div></div>
        </div>
        <div style={{ flex:1,overflowY:"auto",padding:"14px 18px",display:"flex",flexDirection:"column",gap:14 }}>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:11 }}>
            {[{label:"Followers",value:"24.8K",delta:"+12.4%",color:"#8b5cf6",icon:"👥"},{label:"Engagement",value:"8.4%",delta:"+3.2%",color:"#10b981",icon:"📊"},{label:"Reach",value:"142K",delta:"+28%",color:"#f59e0b",icon:"🌐"},{label:"Posts",value:"34",delta:"+6",color:"#ec4899",icon:"✏️"}].map((k,i)=>(
              <div key={k.label} style={{ background:"rgba(255,255,255,0.05)",backdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,padding:"13px 14px",position:"relative",overflow:"hidden" }}>
                <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${k.color},transparent)` }}/>
                <div style={{ fontSize:17,marginBottom:5 }}>{k.icon}</div>
                <div style={{ color:"#64748b",fontSize:9,textTransform:"uppercase",letterSpacing:1 }}>{k.label}</div>
                <div style={{ color:"#f1f5f9",fontSize:21,fontWeight:700,fontFamily:"'Syne',sans-serif",margin:"2px 0" }}>{k.value}</div>
                <div style={{ color:k.color,fontSize:11 }}>↑ {k.delta}</div>
              </div>
            ))}
          </div>
          <div style={{ background:"rgba(255,255,255,0.04)",backdropFilter:"blur(20px)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:12,padding:"11px 14px",display:"flex",alignItems:"center",gap:11 }}>
            <div style={{ width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#ec4899,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>👤</div>
            <div style={{ flex:1,background:"rgba(255,255,255,0.04)",borderRadius:8,padding:"8px 12px",color:"#334155",fontSize:12,border:"1px solid rgba(255,255,255,0.06)" }}>Share something with your network...</div>
            <button style={{ padding:"8px 16px",borderRadius:8,background:"linear-gradient(135deg,#8b5cf6,#6d28d9)",border:"none",color:"#fff",fontWeight:600,fontSize:12,cursor:"pointer",boxShadow:"0 4px 18px rgba(139,92,246,0.42)" }}>Post ↗</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Era 2030 ─────────────────────────────────────────────────────────────────
function Era2030() {
  const [scanY, setScanY] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const MSGS = ["Neural feed synchronized. 847 signals processed.","Predictive match engine: 98.7% accuracy active.","14 high-value connection nodes identified.","Biometric session verified. Trust level: ALPHA."];
  useEffect(() => { const t = setInterval(() => { setMsgIdx(i=>(i+1)%MSGS.length); setGlitch(true); setTimeout(()=>setGlitch(false),140); }, 2700); return ()=>clearInterval(t); }, []);
  useEffect(() => { let raf: number; const s = performance.now(); const tick=(now:number)=>{setScanY(((now-s)/28)%100);raf=requestAnimationFrame(tick);}; raf=requestAnimationFrame(tick); return ()=>cancelAnimationFrame(raf); }, []);
  return (
    <div style={{ fontFamily:"'JetBrains Mono',monospace",width:"100%",height:"100%",background:"#000508",position:"relative",overflow:"hidden",display:"flex" }}>
      <div style={{ position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(0,255,245,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,245,0.022) 1px,transparent 1px)",backgroundSize:"48px 48px",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 50%,transparent 35%,rgba(0,0,0,0.65) 100%)",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",left:0,right:0,height:1,background:"linear-gradient(90deg,transparent,rgba(0,255,245,0.6) 30%,rgba(0,255,245,0.9) 50%,rgba(0,255,245,0.6) 70%,transparent)",top:`${scanY}%`,pointerEvents:"none",zIndex:4 }}/>
      <div style={{ position:"absolute",bottom:25,right:-15,fontFamily:"'Orbitron',sans-serif",fontSize:"clamp(48px,7.5vw,96px)",fontWeight:900,color:"rgba(0,255,245,0.024)",userSelect:"none",pointerEvents:"none",lineHeight:1 }}>NEURAL</div>
      <div style={{ position:"relative",zIndex:5,display:"flex",width:"100%",padding:"16px" }}>
        <div style={{ width:245,flexShrink:0,display:"flex",flexDirection:"column",gap:7,marginRight:11 }}>
          <div style={{ padding:"9px 12px",border:"1px solid rgba(0,255,245,0.13)",borderRadius:4,background:"rgba(0,255,245,0.018)",display:"flex",alignItems:"center",gap:8 }}>
            <motion.div animate={{ boxShadow:["0 0 8px #00fff5","0 0 20px #00fff5","0 0 8px #00fff5"] }} transition={{ repeat:Infinity,duration:2 }} style={{ width:7,height:7,borderRadius:"50%",background:"#00fff5",flexShrink:0 }}/>
            <span style={{ color:"#00fff5",fontFamily:"'Orbitron'",fontSize:11,letterSpacing:3 }}>CONNECTIFY</span>
          </div>
          <div style={{ border:"1px solid rgba(0,255,245,0.09)",borderRadius:4,background:"rgba(0,255,245,0.01)",padding:12,flex:1,display:"flex",flexDirection:"column",gap:8 }}>
            <div style={{ color:"rgba(0,255,245,0.32)",fontSize:8,letterSpacing:3 }}>▸ NEXUS AI</div>
            <div style={{ background:"rgba(0,0,0,0.4)",border:"1px solid rgba(0,255,245,0.06)",borderRadius:4,padding:"8px 10px",minHeight:58 }}>
              <motion.div key={msgIdx} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.22}} style={{ color:glitch?"#ff00c8":"#00fff5",fontSize:10,lineHeight:1.65 }}>
                {MSGS[msgIdx]}<motion.span animate={{opacity:[1,0]}} transition={{repeat:Infinity,duration:0.6}}>_</motion.span>
              </motion.div>
            </div>
            {["◈  Summarize Feed","◈  Map Graph","◈  Optimize Score","◈  Predict Trends"].map(cmd=>(
              <div key={cmd} style={{ padding:"6px 8px",border:"1px solid rgba(0,255,245,0.06)",borderRadius:4,color:"rgba(0,255,245,0.38)",fontSize:10,cursor:"pointer" }}>{cmd}</div>
            ))}
            <div style={{ padding:"8px 10px",border:"1px solid rgba(255,0,200,0.16)",borderRadius:4,background:"rgba(255,0,200,0.018)",display:"flex",alignItems:"center",gap:7 }}>
              <motion.div animate={{scale:[1,1.4,1],opacity:[1,0.5,1]}} transition={{repeat:Infinity,duration:1.4}} style={{ width:7,height:7,borderRadius:"50%",background:"#ff00c8",flexShrink:0 }}/>
              <span style={{ color:"rgba(255,0,200,0.42)",fontSize:9,letterSpacing:1 }}>VOICE ACTIVE</span>
            </div>
          </div>
        </div>
        <div style={{ flex:1,display:"flex",flexDirection:"column",gap:7,marginRight:11 }}>
          <div style={{ padding:"6px 12px",border:"1px solid rgba(0,255,245,0.08)",borderRadius:4,background:"rgba(0,255,245,0.01)",display:"flex",alignItems:"center",gap:8 }}>
            <span style={{ color:"rgba(0,255,245,0.32)",fontSize:8,letterSpacing:3 }}>NEURAL FEED</span>
            <div style={{ flex:1,height:1,background:"rgba(0,255,245,0.06)" }}/>
          </div>
          {[{user:"SARAH_K",nid:"7A2F",tag:"#neural-ux",match:97,text:"Haptic interfaces reduce cognitive load by 60%. The body becomes the screen. Touch-free spatial UI is 3 years from mass deployment."},{user:"MIKE_T",nid:"3B9C",tag:"#ai-futures",match:89,text:"Predictive UI completes your next 3 decisions before you consciously form them. 94.2% accuracy. The interface no longer waits for you."},{user:"PRIYA_S",nid:"5D1E",tag:"#ambient-ux",match:82,text:"Spatial audio + haptic feedback + AR = the new UI stack. We are not building apps. We are building atmospheres."}].map((p,i)=>(
            <motion.div key={i} initial={{opacity:0,x:-8}} whileInView={{opacity:1,x:0}} transition={{delay:i*0.08}}
              style={{ border:"1px solid rgba(0,255,245,0.065)",borderRadius:4,background:"rgba(0,255,245,0.01)",padding:"11px 13px",position:"relative",overflow:"hidden" }}>
              <div style={{ position:"absolute",top:0,left:0,width:`${p.match}%`,height:1,background:"linear-gradient(90deg,#00fff5,transparent)" }}/>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}>
                <div style={{ display:"flex",alignItems:"center",gap:7 }}>
                  <span style={{ color:"#ff00c8",fontSize:10,letterSpacing:1 }}>{p.user}</span>
                  <span style={{ color:"rgba(0,255,245,0.14)",fontSize:8 }}>#{p.nid}</span>
                </div>
                <span style={{ color:"#00fff5",fontFamily:"'Orbitron'",fontSize:11,fontWeight:700 }}>{p.match}%</span>
              </div>
              <p style={{ color:"rgba(0,255,245,0.62)",fontSize:11,lineHeight:1.7,marginBottom:7 }}>{p.text}</p>
              <span style={{ color:"#ff00c8",fontSize:9,letterSpacing:1 }}>{p.tag}</span>
            </motion.div>
          ))}
        </div>
        <div style={{ width:205,flexShrink:0,display:"flex",flexDirection:"column",gap:7 }}>
          {[{label:"REACH RADIUS",value:"2.4M",color:"#00fff5"},{label:"INFLUENCE",value:"847",color:"#ff00c8"},{label:"NEURAL SYNC",value:"99.2%",color:"#a78bfa"},{label:"SIGNAL",value:"Ω 9.4",color:"#fbbf24"}].map(m=>(
            <div key={m.label} style={{ border:`1px solid ${m.color}14`,borderRadius:4,padding:"10px 12px",background:`${m.color}04`,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
              <span style={{ color:`${m.color}42`,fontSize:7,letterSpacing:2 }}>{m.label}</span>
              <span style={{ color:m.color,fontFamily:"'Orbitron'",fontSize:14,fontWeight:700,textShadow:`0 0 14px ${m.color}` }}>{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Landing ─────────────────────────────────────────────────────────────
export default function Landing() {
  const [showIntro,    setShowIntro]    = useState(true);
  const [activeEra,    setActiveEra]    = useState(0);
  const [liveYear,     setLiveYear]     = useState("2010");
  const [transitioning,setTransitioning]= useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate     = useNavigate();
  const { scrollYProgress } = useScroll({ container: containerRef });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const raw = v * 4;
      const idx  = Math.min(Math.floor(raw), 3);
      const frac = raw - idx;
      if (idx !== activeEra) {
        setActiveEra(idx);
        setTransitioning(true);
        setTimeout(() => setTransitioning(false), 700);
      }
      const a = ERAS[Math.min(idx, 2)].yearInt;
      const b = ERAS[Math.min(idx + 1, 3)].yearInt;
      setLiveYear(idx === 3 ? "2030" : String(Math.round(a + (b - a) * frac)));
    });
  }, [scrollYProgress, activeEra]);

  const scrollTo = useCallback((idx: number) => {
    containerRef.current?.scrollTo({ top: idx * (containerRef.current.clientHeight), behavior: "smooth" });
  }, []);

  const era    = ERAS[activeEra];
  const accent = era.accent;

  return (
    // ✅ cursor: "none" only after intro so custom cursor takes over
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "#000", cursor: showIntro ? "default" : "none" }}>

      {/* ✅ Custom cursor always rendered — visible immediately on intro too */}
      <CustomCursor color={era.accent} idx={activeEra} />

      {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}
      <EraFlash active={transitioning} word={era.transitionWord} color={accent} />

      {/* Scroll container */}
      <div ref={containerRef} style={{ width: "100%", height: "100%", overflowY: showIntro ? "hidden" : "scroll", scrollSnapType: "y mandatory" }}>
        {ERAS.map((_, i) => (
          <div key={i} style={{ width: "100%", height: "100vh", scrollSnapAlign: "start", scrollSnapStop: "always" }}>
            <motion.div style={{ width: "100%", height: "100%" }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.45 }} viewport={{ root: containerRef, amount: 0.55 }}>
              {i === 0 && <Era2010 />}
              {i === 1 && <Era2015 />}
              {i === 2 && <Era2020 />}
              {i === 3 && <Era2030 />}
            </motion.div>
          </div>
        ))}
      </div>

      {/* ── Overlay HUD (only after intro) ── */}
      {!showIntro && <>

        {/* Top bar */}
        <div style={{ position:"fixed",top:0,left:0,right:0,zIndex:200,height:42,background:"rgba(0,0,0,0.78)",backdropFilter:"blur(22px)",borderBottom:`1px solid ${accent}18`,display:"flex",alignItems:"center",padding:"0 20px",pointerEvents:"none" }}>
          <motion.span animate={{ color:accent }} transition={{ duration:0.5 }} style={{ fontFamily:"'Orbitron',sans-serif",fontSize:10,letterSpacing:4,fontWeight:700 }}>UI TIME MACHINE</motion.span>
          <div style={{ width:1,height:12,background:"rgba(255,255,255,0.1)",margin:"0 12px" }}/>
          <motion.span animate={{ color:accent }} transition={{ duration:0.5 }} style={{ fontFamily:"'JetBrains Mono'",fontSize:9,letterSpacing:2,opacity:0.65 }}>{era.era} · {era.name.toUpperCase()}</motion.span>
          <div style={{ marginLeft:"auto",display:"flex",gap:5,alignItems:"center" }}>
            {ERAS.map((_,i) => (
              <motion.div key={i} animate={{ width:activeEra===i?22:5,background:activeEra===i?accent:"rgba(255,255,255,0.14)",boxShadow:activeEra===i?`0 0 8px ${accent}`:"none" }} transition={{ duration:0.35 }} style={{ height:5,borderRadius:3 }}/>
            ))}
          </div>
        </div>

        {/* Floating year */}
        <div style={{ position:"fixed",left:18,top:"50%",transform:"translateY(-50%)",zIndex:200,pointerEvents:"none" }}>
          <motion.div animate={{ color:accent }} transition={{ duration:0.5 }} style={{ writingMode:"vertical-rl",fontFamily:era.headFont,fontSize:10,letterSpacing:6,fontWeight:700,opacity:0.5 }}>{liveYear}</motion.div>
        </div>

        {/* Side timeline */}
        <div style={{ position:"fixed",right:20,top:"50%",transform:"translateY(-50%)",zIndex:200,display:"flex",flexDirection:"column",alignItems:"center" }}>
          <div style={{ position:"absolute",top:0,bottom:0,width:1,background:"rgba(255,255,255,0.06)",left:"50%",transform:"translateX(-50%)" }}/>
          {ERAS.map((e,i) => (
            <div key={e.year} onClick={()=>scrollTo(i)} style={{ position:"relative",padding:"13px 0",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1 }}>
              <motion.div animate={{ width:activeEra===i?9:5,height:activeEra===i?9:5,background:activeEra===i?accent:"rgba(255,255,255,0.16)",boxShadow:activeEra===i?`0 0 10px ${accent},0 0 20px ${accent}44`:"none" }} transition={{ duration:0.3 }} style={{ borderRadius:"50%" }}/>
              <AnimatePresence>
                {activeEra===i && (
                  <motion.div initial={{opacity:0,x:10,scale:0.9}} animate={{opacity:1,x:0,scale:1}} exit={{opacity:0,x:10,scale:0.9}} transition={{duration:0.22}}
                    style={{ position:"absolute",right:18,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.88)",backdropFilter:"blur(14px)",border:`1px solid ${accent}25`,borderRadius:5,padding:"3px 9px",whiteSpace:"nowrap",color:accent,fontSize:9,letterSpacing:2,fontFamily:"'JetBrains Mono'" }}>
                    {e.year} · {e.name.toUpperCase()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Bottom caption */}
        <AnimatePresence mode="wait">
          <motion.div key={activeEra} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:0.4,delay:0.15}}
            style={{ position:"fixed",bottom:18,left:"50%",transform:"translateX(-50%)",zIndex:200,pointerEvents:"none" }}>
            <div style={{ background:"rgba(0,0,0,0.78)",backdropFilter:"blur(18px)",border:`1px solid ${accent}18`,borderRadius:100,padding:"5px 18px",display:"inline-flex",alignItems:"center",gap:8 }}>
              <motion.div animate={{ background:accent }} transition={{ duration:0.5 }} style={{ width:5,height:5,borderRadius:"50%",flexShrink:0 }}/>
              <span style={{ color:"rgba(255,255,255,0.38)",fontSize:10,letterSpacing:1,fontFamily:"'JetBrains Mono'",whiteSpace:"nowrap" }}>{era.sub}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explore CTA — appears after first era scroll */}
        {activeEra >= 1 && (
          <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} style={{ position:"fixed",bottom:18,right:20,zIndex:200 }}>
            <button onClick={()=>navigate("/explore")}
              style={{ padding:"9px 18px",borderRadius:8,border:`1px solid ${accent}44`,background:`${accent}10`,color:accent,fontFamily:"'JetBrains Mono'",fontSize:10,letterSpacing:"0.15em",cursor:"pointer" }}>
              EXPLORE TIMELINE →
            </button>
          </motion.div>
        )}

        {/* Scroll hint */}
        <AnimatePresence>
          {activeEra === 0 && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{delay:1.5}}
              style={{ position:"fixed",bottom:55,left:"50%",transform:"translateX(-50%)",zIndex:200,pointerEvents:"none" }}>
              <motion.div animate={{y:[0,6,0]}} transition={{repeat:Infinity,duration:1.8,ease:"easeInOut"}}
                style={{ color:"rgba(255,255,255,0.2)",fontSize:9,letterSpacing:4,textTransform:"uppercase",fontFamily:"'JetBrains Mono'",textAlign:"center" }}>
                scroll to travel ↓
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </>}

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow: hidden; background: #000; }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
