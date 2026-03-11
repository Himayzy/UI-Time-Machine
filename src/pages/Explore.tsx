// src/pages/Explore.tsx
import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEraInterpolation, getEraAccent } from "../hooks/useEraInterpolation";
import { ERA_DATA, MIN_YEAR, MAX_YEAR } from "../data/eras";
import Navbar from "../components/Navbar";

// ─── era stops ────────────────────────────────────────────────────────────────
const ERA_STOPS = [
  { year: 2010, label: "Skeuomorphic",    short: "SKEU"   },
  { year: 2015, label: "Material Design", short: "MATRL"  },
  { year: 2020, label: "Glassmorphism",   short: "GLASS"  },
  { year: 2030, label: "Neural",          short: "NEURAL" },
];

function pct(year: number) {
  return ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
}

// ─── ConnectifyPreview ────────────────────────────────────────────────────────
// Single component — every style property comes from interpolated tokens.
// Nothing is era-branched in layout, only in content labels/icons.
function ConnectifyPreview({ year }: { year: number }) {
  const { tokens } = useEraInterpolation(year);
  const [liked,   setLiked]   = useState(false);
  const [active,  setActive]  = useState("home");
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; k: string }[]>([]);

  const isGlossy = tokens.buttonStyle === "glossy";
  const isGlass  = tokens.buttonStyle === "frosted";
  const isNeon   = tokens.buttonStyle === "neon";
  const isFlat   = tokens.buttonStyle === "flat";

  function addRipple(e: React.MouseEvent<HTMLElement>, k: string) {
    const rect = e.currentTarget.getBoundingClientRect();
    const id   = Date.now() + Math.random();
    setRipples(p => [...p, { id, x: e.clientX - rect.left, y: e.clientY - rect.top, k }]);
    setTimeout(() => setRipples(p => p.filter(r => r.id !== id)), 700);
  }
  const rf = (k: string) => ripples.filter(r => r.k === k);

  // derived style values ──────────────────────────────────────────────────────
  const navBg = isGlossy
    ? "linear-gradient(180deg,#3a7fc1 0%,#144d87 100%)"
    : isFlat   ? tokens.primaryColor
    : isGlass  ? "rgba(255,255,255,0.04)"
    :            "rgba(0,0,0,0.55)";

  const navShadow = isGlossy
    ? "0 3px 12px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.22)"
    : isFlat ? "0 3px 8px rgba(0,0,0,0.25)" : "none";

  const primBg = isGlossy
    ? `linear-gradient(180deg,${tokens.primaryColor} 0%,${tokens.secondaryColor} 100%)`
    : isNeon  ? "transparent"
    : isGlass ? `${tokens.primaryColor}28`
    :            tokens.primaryColor;

  const primBorder = isNeon   ? `1px solid ${tokens.primaryColor}`
                   : isGlossy ? `1px solid ${tokens.secondaryColor}` : "none";

  const primShadow = isGlossy
    ? "0 3px 10px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.22)"
    : isNeon  ? `0 0 14px ${tokens.primaryColor}55`
    : isGlass ? `0 4px 18px ${tokens.primaryColor}33` : "none";

  const cardBg = isGlass  ? "rgba(255,255,255,0.055)"
               : isNeon   ? "rgba(0,255,245,0.012)"
               : isGlossy ? "rgba(255,255,255,0.06)"
               :             tokens.surfaceColor;

  const navItems = isNeon ? ["FEED","NETWORK","SIGNALS","IDENTITY"] : ["Home","Explore","Friends","Messages"];

  const postText = year <= 2013
    ? "Just finished my portfolio! The leather texture sidebar took forever but totally worth it 🎨"
    : year <= 2017 ? "Material Design is the first design system that truly scales. From watch to TV — one system."
    : year <= 2024 ? "Glassmorphism + dark mode is the aesthetic of our era. UI has become emotional ✨"
    : "Haptic interfaces reduce 60% of cognitive load. The body becomes the screen. ◈";

  return (
    <div style={{ width:"100%", height:"100%", background:tokens.bgColor, fontFamily:tokens.fontFamily, display:"flex", flexDirection:"column", position:"relative", overflow:"hidden", transition:"background 0.6s ease" }}>

      {/* — atmosphere layers — */}
      {isGlass && <>
        <div style={{ position:"absolute",width:320,height:320,borderRadius:"50%",background:`radial-gradient(circle,${tokens.primaryColor}1e 0%,transparent 70%)`,top:-100,right:-60,filter:"blur(55px)",pointerEvents:"none" }} />
        <div style={{ position:"absolute",width:230,height:230,borderRadius:"50%",background:`radial-gradient(circle,${tokens.accentColor}16 0%,transparent 70%)`,bottom:-50,left:30,filter:"blur(40px)",pointerEvents:"none" }} />
      </>}
      {isNeon && <div style={{ position:"absolute",inset:0,backgroundImage:`linear-gradient(${tokens.primaryColor}09 1px,transparent 1px),linear-gradient(90deg,${tokens.primaryColor}09 1px,transparent 1px)`,backgroundSize:"36px 36px",pointerEvents:"none" }} />}
      {isGlossy && <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(255,255,255,0.04) 0%,transparent 60%)",pointerEvents:"none" }} />}

      {/* — top navbar — */}
      <div style={{ height:46,flexShrink:0,background:navBg,backdropFilter:isGlass?"blur(24px)":"none",borderBottom:`1px solid ${tokens.borderColor}`,boxShadow:navShadow,display:"flex",alignItems:"center",padding:"0 16px",gap:10,transition:"background 0.5s,box-shadow 0.4s" }}>
        <div style={{ width:26,height:26,flexShrink:0,borderRadius:isGlossy?"50%":isGlass?"7px":isNeon?"3px":"4px",background:isNeon?"transparent":`linear-gradient(135deg,${tokens.primaryColor},${tokens.secondaryColor})`,border:isNeon?`1px solid ${tokens.primaryColor}`:"none",boxShadow:isGlossy?"0 2px 8px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.3)":isNeon?`0 0 10px ${tokens.primaryColor}88`:"none",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",transition:"border-radius 0.5s,background 0.5s" }}>C</div>
        <span style={{ fontFamily:tokens.headingFont,fontSize:isNeon?11:14,fontWeight:700,color:isNeon?tokens.primaryColor:isGlossy||isFlat?"#fff":tokens.textColor,letterSpacing:isNeon?"0.2em":isGlossy?"0.02em":"0",textShadow:isGlossy?"0 1px 2px rgba(0,0,0,0.45)":isNeon?`0 0 12px ${tokens.primaryColor}`:"none",transition:"color 0.4s,letter-spacing 0.4s" }}>{isNeon?"CONNECTIFY":"Connectify"}</span>
        <div style={{ marginLeft:"auto",display:"flex",gap:2 }}>
          {navItems.map(item => (
            <div key={item} onClick={e=>{setActive(item.toLowerCase());addRipple(e,item);}} style={{ padding:"4px 9px",borderRadius:tokens.buttonRadius,fontSize:9,cursor:"pointer",color:active===item.toLowerCase()?(isNeon?tokens.primaryColor:isGlossy||isFlat?"#fff":tokens.accentColor):(isNeon?tokens.mutedColor:isGlossy||isFlat?"rgba(255,255,255,0.65)":tokens.mutedColor),background:isGlossy?"linear-gradient(180deg,rgba(255,255,255,0.09) 0%,rgba(0,0,0,0.09) 100%)":isNeon?active===item.toLowerCase()?`${tokens.primaryColor}12`:"transparent":"transparent",border:isNeon?`1px solid ${active===item.toLowerCase()?tokens.primaryColor+"55":tokens.borderColor}`:"none",letterSpacing:isNeon?"0.1em":"0",transition:"all 0.2s",position:"relative",overflow:"hidden" }}>
              {item}
              {rf(item).map(r=><span key={r.id} style={{ position:"absolute",borderRadius:"50%",background:"rgba(255,255,255,0.22)",width:60,height:60,left:r.x-30,top:r.y-30,animation:"rpl .6s linear",pointerEvents:"none" }}/>)}
            </div>
          ))}
        </div>
      </div>

      {/* — body — */}
      <div style={{ flex:1,overflowY:"auto",padding:"16px 18px",display:"flex",flexDirection:"column",gap:12 }}>

        {/* post card */}
        <div style={{ background:cardBg,backdropFilter:isGlass?"blur(20px)":"none",border:`1px solid ${tokens.borderColor}`,borderRadius:tokens.borderRadius,padding:"14px 16px",boxShadow:tokens.cardShadow,position:"relative",overflow:"hidden",transition:"background 0.5s,border-radius 0.5s,box-shadow 0.5s" }}>
          {isGlossy && <div style={{ position:"absolute",top:0,left:0,right:0,height:1,background:"rgba(255,255,255,0.18)" }}/>}
          {isNeon   && <div style={{ position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,${tokens.primaryColor},transparent)` }}/>}

          <div style={{ display:"flex",gap:11,alignItems:"center",marginBottom:10 }}>
            <div style={{ width:36,height:36,flexShrink:0,borderRadius:isGlossy?"50%":tokens.borderRadius,background:`linear-gradient(135deg,${tokens.accentColor},${tokens.primaryColor})`,border:`2px solid ${tokens.borderColor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,boxShadow:isNeon?`0 0 12px ${tokens.accentColor}44`:isGlossy?"0 2px 6px rgba(0,0,0,0.4)":"none",transition:"border-radius 0.5s" }}>{isNeon?"◈":"👤"}</div>
            <div>
              <div style={{ color:isNeon?tokens.accentColor:tokens.primaryColor,fontSize:tokens.fontSize,fontWeight:600,letterSpacing:isNeon?"0.1em":"0",transition:"color 0.4s" }}>{isNeon?"SARAH_K":"Sarah K."}</div>
              <div style={{ color:tokens.mutedColor,fontSize:10,transition:"color 0.4s" }}>{isNeon?"3 CYCLES AGO · MATCH 97%":"Just now"}</div>
            </div>
          </div>

          <p style={{ color:tokens.textColor,fontSize:tokens.fontSize,lineHeight:1.7,marginBottom:12,transition:"color 0.4s,font-size 0.3s" }}>{postText}</p>

          <div style={{ display:"flex",gap:7 }}>
            {(isNeon?["◈ SIGNAL","◈ LINK","◈ SYNC"]:["👍 Like","💬 Comment","↗ Share"]).map((btn,i)=>(
              <button key={btn} onClick={e=>{addRipple(e,btn);if(i===0)setLiked(l=>!l);}} style={{ padding:i===0?"7px 16px":"7px 11px",borderRadius:tokens.buttonRadius,border:i===0?primBorder:(isNeon?`1px solid ${tokens.borderColor}`:"none"),background:i===0?(liked&&isNeon?`${tokens.accentColor}18`:primBg):(isGlass?"rgba(255,255,255,0.04)":"transparent"),color:i===0?(isNeon?(liked?tokens.accentColor:tokens.mutedColor):isGlossy?"#fff":isGlass?tokens.accentColor:"#fff"):tokens.mutedColor,fontSize:10,fontWeight:isNeon?400:500,letterSpacing:isNeon?"0.12em":"0.03em",cursor:"pointer",boxShadow:i===0?primShadow:"none",textShadow:i===0&&isGlossy?"0 1px 2px rgba(0,0,0,0.4)":"none",position:"relative",overflow:"hidden",transition:"all 0.25s" }}>
                {btn}
                {rf(btn).map(r=><span key={r.id} style={{ position:"absolute",borderRadius:"50%",background:"rgba(255,255,255,0.22)",width:80,height:80,left:r.x-40,top:r.y-40,animation:"rpl .6s linear",pointerEvents:"none" }}/>)}
              </button>
            ))}
          </div>
        </div>

        {/* trending card */}
        <div style={{ background:cardBg,backdropFilter:isGlass?"blur(20px)":"none",border:`1px solid ${tokens.borderColor}`,borderRadius:tokens.borderRadius,padding:"12px 14px",transition:"background 0.5s,border-radius 0.5s" }}>
          <div style={{ color:tokens.mutedColor,fontSize:9,letterSpacing:isNeon?"0.2em":"0.05em",marginBottom:8 }}>{isNeon?"◈ TRENDING SIGNALS":"Trending Now"}</div>
          <div style={{ display:"flex",flexWrap:"wrap",gap:5 }}>
            {(isNeon?["#neural-ux","#ambient","#haptic","#spatialUI"]:["#WebDesign","#UITrends","#Design","#CSS3"]).map(tag=>(
              <div key={tag} style={{ padding:"3px 9px",borderRadius:tokens.buttonRadius,background:`${tokens.primaryColor}15`,border:`1px solid ${tokens.borderColor}`,color:tokens.accentColor,fontSize:10,letterSpacing:isNeon?"0.08em":"0",transition:"border-radius 0.5s,background 0.5s,color 0.4s" }}>{tag}</div>
            ))}
          </div>
        </div>

        {/* stats card */}
        <div style={{ background:cardBg,backdropFilter:isGlass?"blur(20px)":"none",border:`1px solid ${tokens.borderColor}`,borderRadius:tokens.borderRadius,padding:"12px 14px",display:"flex",gap:16,transition:"background 0.5s,border-radius 0.5s" }}>
          {(isNeon?[["REACH","2.4M","#00fff5"],["SIGNAL","847","#ff00c8"],["SYNC","99.2%","#a78bfa"]]:
                   [["Posts","128",""],["Friends","243",""],["Likes","1.4k",""]]).map(([lbl,val,col])=>(
            <div key={lbl as string} style={{ flex:1,textAlign:"center" }}>
              <div style={{ color:(col as string)||tokens.accentColor,fontSize:16,fontWeight:700,fontFamily:tokens.headingFont,transition:"color 0.4s" }}>{val}</div>
              <div style={{ color:tokens.mutedColor,fontSize:9,letterSpacing:isNeon?"0.15em":"0.03em",marginTop:2 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes rpl{0%{transform:scale(0);opacity:1}100%{transform:scale(4);opacity:0}}`}</style>
    </div>
  );
}

// ─── BigScrubber ──────────────────────────────────────────────────────────────
function BigScrubber({ year, onChange, accent }: { year: number; onChange: (y: number) => void; accent: string }) {
  const trackRef  = useRef<HTMLDivElement>(null);
  const dragging  = useRef(false);
  const [isDrag,  setIsDrag] = useState(false);

  const resolve = useCallback((clientX: number) => {
    if (!trackRef.current) return;
    const { left, width } = trackRef.current.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - left) / width));
    onChange(Math.round(MIN_YEAR + t * (MAX_YEAR - MIN_YEAR)));
  }, [onChange]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true; setIsDrag(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    resolve(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => { if (dragging.current) resolve(e.clientX); };
  const onPointerUp   = () => { dragging.current = false; setIsDrag(false); };

  const p = pct(year);

  return (
    <div style={{ width:"100%", userSelect:"none" }}>

      {/* Era labels above */}
      <div style={{ position:"relative", height:26, marginBottom:6 }}>
        {ERA_STOPS.map(stop => {
          const sp     = pct(stop.year);
          const isNear = Math.abs(year - stop.year) <= 2;
          const ea     = getEraAccent(stop.year);
          return (
            <button key={stop.year} onClick={() => onChange(stop.year)}
              style={{ position:"absolute",left:`${sp}%`,transform:"translateX(-50%)",background:"transparent",border:"none",fontFamily:"'JetBrains Mono',monospace",fontSize:isNear?11:9,letterSpacing:"0.08em",color:isNear?ea:"rgba(255,255,255,0.22)",cursor:"pointer",transition:"all 0.3s",padding:"1px 0",whiteSpace:"nowrap",fontWeight:isNear?700:400 }}>
              {stop.label}
            </button>
          );
        })}
      </div>

      {/* Track */}
      <div ref={trackRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
        style={{ position:"relative",height:8,borderRadius:4,background:"rgba(255,255,255,0.07)",cursor:"ew-resize" }}>

        {/* gradient bed */}
        <div style={{ position:"absolute",inset:0,borderRadius:4,background:"linear-gradient(90deg,#5dade244 0%,#1976d244 25%,#8b5cf644 50%,#00fff544 100%)" }} />

        {/* fill */}
        <motion.div animate={{ width:`${p}%` }} transition={{ type:"spring",stiffness:320,damping:38 }}
          style={{ position:"absolute",left:0,top:0,bottom:0,borderRadius:4,background:`linear-gradient(90deg,#5dade2,${accent})`,pointerEvents:"none" }} />

        {/* era ticks */}
        {ERA_STOPS.map(stop => {
          const sp = pct(stop.year);
          const ea = getEraAccent(stop.year);
          return (
            <div key={stop.year} style={{ position:"absolute",left:`${sp}%`,top:"50%",transform:"translate(-50%,-50%)",display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none" }}>
              <div style={{ width:2,height:16,background:`${ea}55`,borderRadius:1 }} />
            </div>
          );
        })}

        {/* thumb */}
        <motion.div animate={{ left:`${p}%`, scale:isDrag?1.35:1 }} transition={{ type:"spring",stiffness:320,damping:38,scale:{duration:0.15} }}
          style={{ position:"absolute",top:"50%",transform:"translate(-50%,-50%)",width:22,height:22,borderRadius:"50%",background:"#000",border:`2.5px solid ${accent}`,boxShadow:`0 0 14px ${accent},0 0 28px ${accent}44`,cursor:isDrag?"grabbing":"grab",zIndex:10,pointerEvents:"none" }} />
      </div>

      {/* Year ticks below */}
      <div style={{ position:"relative",height:22,marginTop:6 }}>
        {Array.from({ length:11 }, (_,i) => 2010 + i * 2).map(y => {
          const sp = pct(y);
          return (
            <div key={y} style={{ position:"absolute",left:`${sp}%`,transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:2,pointerEvents:"none" }}>
              <div style={{ width:1,height:4,background:"rgba(255,255,255,0.12)" }} />
              <span style={{ fontFamily:"'JetBrains Mono'",fontSize:8,color:"rgba(255,255,255,0.18)",whiteSpace:"nowrap" }}>{y}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Token morph strip ────────────────────────────────────────────────────────
function TokenStrip({ year, accent }: { year: number; accent: string }) {
  const { tokens, label } = useEraInterpolation(year);

  const items = [
    { k:"ERA",     v:label,                                             swatch:accent,             isColor:true  },
    { k:"BG",      v:tokens.bgColor,                                    swatch:tokens.bgColor,     isColor:true  },
    { k:"PRIMARY", v:tokens.primaryColor,                               swatch:tokens.primaryColor,isColor:true  },
    { k:"RADIUS",  v:tokens.borderRadius,                               swatch:"",                 isColor:false },
    { k:"SHADOW",  v:tokens.buttonStyle,                                swatch:"",                 isColor:false },
    { k:"NAV",     v:tokens.navStyle,                                   swatch:"",                 isColor:false },
    { k:"FONT",    v:tokens.fontFamily.split(",")[0].replace(/'/g,""),  swatch:"",                 isColor:false },
    { k:"SIZE",    v:tokens.fontSize,                                   swatch:"",                 isColor:false },
  ];

  return (
    <div style={{ display:"flex",gap:7,flexWrap:"wrap" }}>
      {items.map(item => (
        <div key={item.k} style={{ display:"flex",alignItems:"center",gap:5,padding:"5px 11px",borderRadius:6,border:`1px solid ${accent}18`,background:`${accent}06`,backdropFilter:"blur(10px)" }}>
          <span style={{ color:"rgba(255,255,255,0.28)",fontSize:8,letterSpacing:"0.2em",fontFamily:"'JetBrains Mono'" }}>{item.k}</span>
          {item.isColor && <div style={{ width:10,height:10,borderRadius:2,background:item.swatch,border:"1px solid rgba(255,255,255,0.15)",flexShrink:0,transition:"background 0.4s" }} />}
          <motion.span animate={{ color:accent }} transition={{ duration:0.35 }} style={{ fontSize:9,fontFamily:"'JetBrains Mono'",fontWeight:600 }}>{item.v}</motion.span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Explore page ────────────────────────────────────────────────────────
export default function Explore() {
  const [year, setYear] = useState(2010);
  const { tokens, label, accent, nearestYear } = useEraInterpolation(year);
  const navigate = useNavigate();

  // spring-animated year number for the counter
  const springYear   = useSpring(2010, { stiffness:120, damping:28 });
  const displayYear  = useTransform(springYear, v => String(Math.round(v)));
  useEffect(() => { springYear.set(year); }, [year, springYear]);

  // keyboard arrows
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setYear(y => Math.min(MAX_YEAR, y + 1));
      if (e.key === "ArrowLeft")  setYear(y => Math.max(MIN_YEAR, y - 1));
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div style={{ minHeight:"100vh",background:"#000508",fontFamily:"'JetBrains Mono',monospace",paddingTop:52 }}>
      <Navbar accent={accent} />

      {/* ── Hero heading ── */}
      <div style={{ padding:"44px 40px 0",maxWidth:1200,margin:"0 auto" }}>
        <motion.div initial={{ opacity:0,y:24 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.7 }}>
          <div style={{ color:"rgba(255,255,255,0.18)",fontSize:9,letterSpacing:"0.38em",marginBottom:10 }}>INTERACTIVE TIMELINE EXPLORER</div>
          <div style={{ display:"flex",alignItems:"flex-end",gap:24,flexWrap:"wrap",marginBottom:10 }}>
            <h1 style={{ fontFamily:"'Orbitron',sans-serif",fontSize:"clamp(26px,4vw,52px)",fontWeight:900,color:"#fff",lineHeight:1.05,letterSpacing:"-0.01em" }}>
              Drag to morph<br/>
              <motion.span animate={{ color:accent }} transition={{ duration:0.35 }}>design history</motion.span>
            </h1>
            <p style={{ color:"rgba(255,255,255,0.28)",fontSize:12,lineHeight:1.8,maxWidth:380,paddingBottom:4 }}>
              Every year 2010 → 2030. Colors, shadows, typography, button styles — everything interpolates in real time.
              <br/><span style={{ opacity:0.5 }}>← → arrow keys also work</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* ── Scrubber card ── */}
      <div style={{ padding:"20px 40px 0",maxWidth:1200,margin:"0 auto" }}>

        {/* Year + era label + deep-dive button */}
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18,flexWrap:"wrap",gap:12 }}>
          <div style={{ display:"flex",alignItems:"baseline",gap:14 }}>
            <motion.span style={{ fontFamily:"'Orbitron',sans-serif",fontSize:"clamp(48px,8vw,88px)",fontWeight:900,lineHeight:1,color:accent,textShadow:`0 0 40px ${accent}44`,transition:"color 0.35s" }}>
              <motion.span>{displayYear}</motion.span>
            </motion.span>
            <motion.span animate={{ color:accent,opacity:0.8 }} transition={{ duration:0.35 }}
              style={{ fontFamily:"'Syne',sans-serif",fontSize:"clamp(13px,2vw,20px)",fontWeight:700 }}>{label}</motion.span>
          </div>
          <motion.button onClick={() => navigate(`/era/${nearestYear}`)}
            whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
            style={{ padding:"11px 22px",borderRadius:10,border:`1px solid ${accent}55`,background:`${accent}0e`,color:accent,fontFamily:"'JetBrains Mono'",fontSize:11,letterSpacing:"0.15em",cursor:"pointer",boxShadow:`0 0 20px ${accent}18`,flexShrink:0,transition:"border-color 0.3s,background 0.3s" }}>
            DEEP DIVE →
          </motion.button>
        </div>

        {/* The scrubber itself */}
        <motion.div
          animate={{ borderColor:`${accent}20`,boxShadow:`0 0 50px ${accent}0c` }}
          transition={{ duration:0.4 }}
          style={{ padding:"26px 32px 22px",borderRadius:18,background:"rgba(255,255,255,0.025)",backdropFilter:"blur(24px)",border:`1px solid ${accent}20`,marginBottom:14 }}>
          <BigScrubber year={year} onChange={setYear} accent={accent} />
        </motion.div>

        {/* Token strip */}
        <TokenStrip year={year} accent={accent} />
      </div>

      {/* ── Main two-column area ── */}
      <div style={{ padding:"28px 40px 60px",maxWidth:1200,margin:"0 auto" }}>
        <div style={{ display:"grid",gridTemplateColumns:"1.45fr 1fr",gap:28,alignItems:"start" }} className="explore-main-grid">

          {/* LEFT — dominant live preview */}
          <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
            <div style={{ color:"rgba(255,255,255,0.18)",fontSize:9,letterSpacing:"0.3em" }}>◈ LIVE PREVIEW — CONNECTIFY APP</div>

            {/* Morphing frame */}
            <motion.div
              animate={{ borderColor:`${accent}32`,boxShadow:`0 0 0 1px ${accent}14,0 24px 60px ${accent}18,inset 0 0 0 1px rgba(255,255,255,0.03)` }}
              transition={{ duration:0.45 }}
              style={{ height:520,borderRadius:18,overflow:"hidden",border:`1px solid ${accent}30`,position:"relative" }}>
              {/* accent top line */}
              <motion.div animate={{ background:`linear-gradient(90deg,${accent},${accent}00)` }} transition={{ duration:0.45 }}
                style={{ position:"absolute",top:0,left:0,right:0,height:2,zIndex:10,pointerEvents:"none" }} />
              <ConnectifyPreview year={year} />
            </motion.div>

            {/* Era quick-jump */}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8 }}>
              {ERA_STOPS.map(stop => {
                const ea   = getEraAccent(stop.year);
                const isOn = Math.abs(year - stop.year) < 3;
                return (
                  <motion.button key={stop.year} onClick={() => setYear(stop.year)} whileHover={{ y:-2 }} whileTap={{ scale:0.97 }}
                    style={{ padding:"10px 8px",borderRadius:10,border:`1px solid ${isOn?ea:"rgba(255,255,255,0.07)"}`,background:isOn?`${ea}12`:"rgba(255,255,255,0.02)",cursor:"pointer",transition:"all 0.25s",textAlign:"center" }}>
                    <div style={{ color:isOn?ea:"rgba(255,255,255,0.3)",fontFamily:"'Orbitron',sans-serif",fontSize:13,fontWeight:700 }}>{stop.year}</div>
                    <div style={{ color:"rgba(255,255,255,0.18)",fontSize:8,marginTop:3,letterSpacing:"0.1em" }}>{stop.short}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* RIGHT — era info cards */}
          <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
            <div style={{ color:"rgba(255,255,255,0.18)",fontSize:9,letterSpacing:"0.3em" }}>◈ ERA HISTORY</div>

            {ERA_STOPS.map(stop => {
              const ea      = getEraAccent(stop.year);
              const era     = ERA_DATA[stop.year];
              const isFocus = Math.abs(year - stop.year) < 3;

              return (
                <motion.div key={stop.year}
                  animate={{ borderColor:isFocus?`${ea}44`:"rgba(255,255,255,0.05)",background:isFocus?`${ea}09`:"rgba(255,255,255,0.02)",scale:isFocus?1:0.988 }}
                  transition={{ duration:0.35 }}
                  style={{ borderRadius:12,border:"1px solid rgba(255,255,255,0.05)",padding:"16px 18px",cursor:"pointer",position:"relative",overflow:"hidden" }}
                  onClick={() => setYear(stop.year)}>

                  {/* left bar */}
                  <motion.div animate={{ opacity:isFocus?1:0 }} transition={{ duration:0.3 }}
                    style={{ position:"absolute",left:0,top:0,bottom:0,width:3,borderRadius:"12px 0 0 12px",background:`linear-gradient(180deg,${ea},${ea}00)` }} />

                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                    <div>
                      <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:5 }}>
                        <motion.span animate={{ color:isFocus?ea:"rgba(255,255,255,0.5)" }} transition={{ duration:0.3 }}
                          style={{ fontFamily:"'Orbitron',sans-serif",fontSize:15,fontWeight:700 }}>{stop.year}</motion.span>
                        <AnimatePresence>
                          {isFocus && (
                            <motion.span initial={{ opacity:0,scale:0.8 }} animate={{ opacity:1,scale:1 }} exit={{ opacity:0,scale:0.8 }}
                              style={{ fontSize:8,color:ea,letterSpacing:"0.15em",background:`${ea}14`,border:`1px solid ${ea}33`,borderRadius:4,padding:"1px 6px" }}>CURRENT</motion.span>
                          )}
                        </AnimatePresence>
                      </div>
                      <div style={{ color:isFocus?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.35)",fontSize:12,fontFamily:"'Syne',sans-serif",fontWeight:600,marginBottom:4,transition:"color 0.3s" }}>{stop.label}</div>
                      <div style={{ color:"rgba(255,255,255,0.25)",fontSize:11,lineHeight:1.6 }}>{era.tagline}</div>
                    </div>
                    <button onClick={e=>{e.stopPropagation();navigate(`/era/${stop.year}`);}}
                      style={{ background:"transparent",border:`1px solid ${ea}22`,borderRadius:6,padding:"4px 10px",color:isFocus?ea:"rgba(255,255,255,0.2)",fontSize:9,cursor:"pointer",letterSpacing:"0.1em",flexShrink:0,marginLeft:8,transition:"all 0.25s" }}>INFO →</button>
                  </div>
                </motion.div>
              );
            })}

            {/* compare CTA */}
            <motion.button onClick={() => navigate("/compare")}
              whileHover={{ scale:1.02,borderColor:`${accent}55` }} whileTap={{ scale:0.98 }}
              style={{ width:"100%",marginTop:6,padding:"14px",borderRadius:12,border:`1px solid ${accent}22`,background:`${accent}06`,color:accent,fontFamily:"'JetBrains Mono'",fontSize:10,letterSpacing:"0.18em",cursor:"pointer",transition:"all 0.3s" }}>
              ◈ COMPARE ANY TWO ERAS →
            </motion.button>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .explore-main-grid{grid-template-columns:1fr!important;} }
      `}</style>
    </div>
  );
}
