export interface DesignTokens {
  primaryColor: string;
  secondaryColor: string;
  bgColor: string;
  surfaceColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  borderColor: string;
  borderRadius: string;
  buttonRadius: string;
  shadow: string;
  cardShadow: string;
  fontFamily: string;
  headingFont: string;
  fontSize: string;
  fontWeight: string;
  letterSpacing: string;
  buttonStyle: "glossy" | "flat" | "frosted" | "neon";
  navStyle: "chrome" | "flat" | "glass" | "minimal";
}

export interface EraInfo {
  year: number;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  principles: { title: string; description: string }[];
  realProducts: { name: string; description: string }[];
  tokens: DesignTokens;
  transitionWord: string;
  headFont: string;
}

export const ERA_DATA: Record<number, EraInfo> = {
  2010: {
    year: 2010,
    name: "Skeuomorphic Web",
    tagline: "Design mimicked the physical world.",
    description:
      "Designers crafted interfaces that looked and felt like real-world objects — leather notebooks, wooden shelves, brushed metal. Every pixel was crafted to simulate texture, depth and materiality. The goal was to make digital feel familiar.",
    accent: "#5dade2",
    transitionWord: "EVOLVING",
    headFont: "'Bebas Neue', sans-serif",
    principles: [
      { title: "Texture & Depth", description: "Surfaces had grain, gloss, and shadow. Buttons looked pressable. Screens felt tactile." },
      { title: "Metaphor-driven UI", description: "A notes app looked like a legal pad. A calendar looked like a desk calendar." },
      { title: "Glossy Everything", description: "Gradients, bevels, inner glows, and reflections on every interactive element." },
      { title: "Rich Chrome", description: "Navigation bars were thick, metallic, and dimensional with heavy drop shadows." },
    ],
    realProducts: [
      { name: "Early Facebook", description: "Blue chrome navbar, glossy buttons, sidebar navigation with embossed panels." },
      { name: "iOS 4 (Apple)", description: "The pinnacle of skeuomorphism — leather stitching in Calendar, wooden shelves in iBooks." },
      { name: "Rdio", description: "Beautiful album art-driven music player with physical record player metaphors." },
    ],
    tokens: {
      primaryColor: "#3498db",
      secondaryColor: "#1a5c99",
      bgColor: "#0d2b45",
      surfaceColor: "#1c5988",
      textColor: "#d6eaf8",
      mutedColor: "#4a7a9b",
      accentColor: "#5dade2",
      borderColor: "rgba(74,159,212,0.4)",
      borderRadius: "8px",
      buttonRadius: "5px",
      shadow: "0 4px 12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)",
      cardShadow: "0 6px 18px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
      fontFamily: "'Playfair Display', serif",
      headingFont: "'Bebas Neue', sans-serif",
      fontSize: "13px",
      fontWeight: "400",
      letterSpacing: "0.01em",
      buttonStyle: "glossy",
      navStyle: "chrome",
    },
  },
  2015: {
    year: 2015,
    name: "Material Design",
    tagline: "Design became a universal language.",
    description:
      "Google published Material Design in 2014, and by 2015 it had swept the industry. Design became systematic — every shadow had a specific elevation, every motion had a purpose, every component followed rules. It was the first truly global design system.",
    accent: "#1976d2",
    transitionWord: "SHIFTING",
    headFont: "'Unbounded', sans-serif",
    principles: [
      { title: "Elevation System", description: "Every surface has a z-depth. Shadow = elevation. Shadows are precise, not decorative." },
      { title: "Meaningful Motion", description: "Animations communicate hierarchy and state change. Motion has direction and meaning." },
      { title: "Bold Typography", description: "Roboto. Clear hierarchy. UPPERCASE labels. Weight contrast over size contrast." },
      { title: "Ink & Paper", description: "Flat cards on white. The FAB. Ripple effects. Color is bold and intentional." },
    ],
    realProducts: [
      { name: "Google Inbox", description: "First flagship Material Design app. Cards, FAB, swipe-to-archive, elevation mastery." },
      { name: "Android Lollipop", description: "Material Design OS-wide. The ripple effect on every tap." },
      { name: "Trello (2015 redesign)", description: "Adopted Material card patterns that became a template for SaaS." },
    ],
    tokens: {
      primaryColor: "#1565c0",
      secondaryColor: "#0d47a1",
      bgColor: "#eceff1",
      surfaceColor: "#ffffff",
      textColor: "#212121",
      mutedColor: "#757575",
      accentColor: "#1976d2",
      borderColor: "rgba(0,0,0,0.08)",
      borderRadius: "2px",
      buttonRadius: "2px",
      shadow: "0 2px 2px rgba(0,0,0,0.14), 0 3px 1px rgba(0,0,0,0.12), 0 1px 5px rgba(0,0,0,0.2)",
      cardShadow: "0 4px 5px rgba(0,0,0,0.14), 0 1px 10px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.2)",
      fontFamily: "'Roboto', sans-serif",
      headingFont: "'Unbounded', sans-serif",
      fontSize: "14px",
      fontWeight: "400",
      letterSpacing: "0.01em",
      buttonStyle: "flat",
      navStyle: "flat",
    },
  },
  2020: {
    year: 2020,
    name: "Glassmorphism",
    tagline: "Design became emotional.",
    description:
      "The pandemic pushed everything online. SaaS exploded. Dark mode became standard. Designers discovered that frosted glass, gradient orbs, and noise textures created a sense of premium depth without skeuomorphic heaviness. UI became brand identity.",
    accent: "#8b5cf6",
    transitionWord: "DISSOLVING",
    headFont: "'Syne', sans-serif",
    principles: [
      { title: "Frosted Glass", description: "backdrop-filter: blur(). Translucent surfaces layered over gradient backgrounds." },
      { title: "Gradient Orbs", description: "Soft color blobs create depth and atmosphere behind glass panels." },
      { title: "Dark by Default", description: "Dark backgrounds became the premium choice. Light = outdated." },
      { title: "Noise & Texture", description: "SVG noise overlays add organic warmth to digital gradients." },
    ],
    realProducts: [
      { name: "Linear", description: "The definitive glassmorphism SaaS product. Dark, blurred, premium." },
      { name: "macOS Big Sur", description: "Apple adopted frosted glass system-wide. Validated the trend globally." },
      { name: "Stripe Dashboard", description: "Dark glassmorphism with gradient accents. The SaaS gold standard." },
    ],
    tokens: {
      primaryColor: "#8b5cf6",
      secondaryColor: "#6d28d9",
      bgColor: "#0f0c29",
      surfaceColor: "rgba(255,255,255,0.05)",
      textColor: "#f1f5f9",
      mutedColor: "#64748b",
      accentColor: "#a78bfa",
      borderColor: "rgba(255,255,255,0.09)",
      borderRadius: "14px",
      buttonRadius: "10px",
      shadow: "0 4px 20px rgba(139,92,246,0.35)",
      cardShadow: "0 8px 32px rgba(0,0,0,0.4)",
      fontFamily: "'DM Sans', sans-serif",
      headingFont: "'Syne', sans-serif",
      fontSize: "14px",
      fontWeight: "400",
      letterSpacing: "-0.01em",
      buttonStyle: "frosted",
      navStyle: "glass",
    },
  },
  2030: {
    year: 2030,
    name: "Neural Interface",
    tagline: "Design disappeared.",
    description:
      "By 2030, traditional UI conventions dissolved. Screens became ambient. AI predicted intent before action. Spatial computing, neural feedback, and persistent data overlays replaced apps and windows. The interface became invisible — woven into environment.",
    accent: "#00fff5",
    transitionWord: "TRANSCENDING",
    headFont: "'Orbitron', sans-serif",
    principles: [
      { title: "Ambient Intelligence", description: "UI predicts and acts. No clicks needed. Interfaces respond to context, not commands." },
      { title: "Signal over Chrome", description: "Every pixel earns its place. Data density > decoration. Grid lines replace borders." },
      { title: "Monochrome + One Accent", description: "Black substrates, single neon accent per context. Color is signal, not style." },
      { title: "Persistent Data Overlays", description: "Real-time metrics, match percentages, biometric feedback — always visible." },
    ],
    realProducts: [
      { name: "Apple Vision OS", description: "The first spatial computing OS. No fixed screens, no fixed layouts." },
      { name: "Neuralink Dashboard", description: "Data-dense neural feedback interfaces. Information as atmosphere." },
      { name: "AI-native apps", description: "Copilot, Claude, Gemini — interfaces built around AI response, not user input." },
    ],
    tokens: {
      primaryColor: "#00fff5",
      secondaryColor: "#ff00c8",
      bgColor: "#000508",
      surfaceColor: "rgba(0,255,245,0.015)",
      textColor: "rgba(0,255,245,0.8)",
      mutedColor: "rgba(0,255,245,0.3)",
      accentColor: "#ff00c8",
      borderColor: "rgba(0,255,245,0.1)",
      borderRadius: "4px",
      buttonRadius: "4px",
      shadow: "0 0 20px rgba(0,255,245,0.2)",
      cardShadow: "0 0 30px rgba(0,255,245,0.1)",
      fontFamily: "'JetBrains Mono', monospace",
      headingFont: "'Orbitron', sans-serif",
      fontSize: "11px",
      fontWeight: "400",
      letterSpacing: "0.05em",
      buttonStyle: "neon",
      navStyle: "minimal",
    },
  },
};

// Key years that are "defined" eras
export const ERA_YEARS = [2010, 2015, 2020, 2030] as const;
export type EraYear = typeof ERA_YEARS[number];

// All years for timeline
export const MIN_YEAR = 2010;
export const MAX_YEAR = 2030;