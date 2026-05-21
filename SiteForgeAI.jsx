import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#060811",
  surface: "#0d1117",
  card: "#111827",
  border: "#1f2937",
  accent: "#6366f1",
  accentGlow: "#818cf8",
  green: "#10b981",
  pink: "#ec4899",
  text: "#f9fafb",
  muted: "#6b7280",
  subtle: "#374151",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${COLORS.bg}; color: ${COLORS.text}; font-family: 'DM Sans', sans-serif; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${COLORS.bg}; } ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 2px; }
  
  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  @keyframes glow { 0%,100% { box-shadow: 0 0 20px #6366f144; } 50% { box-shadow: 0 0 40px #6366f188, 0 0 80px #6366f122; } }
  @keyframes typing { from { width: 0; } to { width: 100%; } }
  @keyframes blink { 0%,100% { border-color: transparent; } 50% { border-color: ${COLORS.accentGlow}; } }
  @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
  @keyframes gradientShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
  
  .fade-up { animation: fadeUp 0.6s ease forwards; }
  .glow-btn { animation: glow 3s ease-in-out infinite; }
  .float { animation: float 4s ease-in-out infinite; }
  
  .glass {
    background: rgba(17,24,39,0.7);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(99,102,241,0.15);
  }
  
  .gradient-text {
    background: linear-gradient(135deg, #818cf8, #6366f1, #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .btn-primary {
    background: linear-gradient(135deg, #6366f1, #818cf8);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 30px #6366f155; }
  .btn-primary:active { transform: translateY(0); }
  
  .btn-ghost {
    background: transparent;
    color: ${COLORS.muted};
    border: 1px solid ${COLORS.border};
    padding: 10px 20px;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-ghost:hover { color: ${COLORS.text}; border-color: ${COLORS.accent}; background: rgba(99,102,241,0.08); }
  
  .input-field {
    background: rgba(17,24,39,0.8);
    border: 1px solid ${COLORS.border};
    color: ${COLORS.text};
    padding: 12px 16px;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    width: 100%;
    transition: all 0.2s;
    outline: none;
  }
  .input-field:focus { border-color: ${COLORS.accent}; box-shadow: 0 0 0 3px rgba(99,102,241,0.15); }
  .input-field::placeholder { color: ${COLORS.muted}; }
  
  .card {
    background: ${COLORS.card};
    border: 1px solid ${COLORS.border};
    border-radius: 16px;
    padding: 24px;
  }
  
  .tag {
    background: rgba(99,102,241,0.15);
    color: ${COLORS.accentGlow};
    border: 1px solid rgba(99,102,241,0.3);
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  
  .shimmer {
    background: linear-gradient(90deg, #1f2937 25%, #374151 50%, #1f2937 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: 8px;
  }
  
  .nav-link {
    color: ${COLORS.muted};
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: color 0.2s;
    cursor: pointer;
    background: none;
    border: none;
    font-family: 'DM Sans', sans-serif;
  }
  .nav-link:hover { color: ${COLORS.text}; }
  
  .step-btn {
    background: rgba(17,24,39,0.9);
    border: 1px solid ${COLORS.border};
    color: ${COLORS.muted};
    padding: 10px 16px;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
  }
  .step-btn:hover { border-color: ${COLORS.accent}; color: ${COLORS.text}; background: rgba(99,102,241,0.1); }
  .step-btn.selected { border-color: ${COLORS.accent}; color: ${COLORS.accentGlow}; background: rgba(99,102,241,0.15); }
  
  .enhance-btn {
    background: rgba(17,24,39,0.9);
    border: 1px solid ${COLORS.border};
    color: ${COLORS.muted};
    padding: 8px 14px;
    border-radius: 20px;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
    white-space: nowrap;
  }
  .enhance-btn:hover { border-color: #818cf8; color: #818cf8; background: rgba(99,102,241,0.12); }

  .preview-section {
    padding: 32px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    transition: all 0.3s;
  }
  .preview-section:hover { background: rgba(99,102,241,0.03); }

  .mobile-preview { max-width: 375px; margin: 0 auto; }
`;

const MOCK_SITE_DATA = {
  hero: {
    headline: "Elevate Your Business to New Heights",
    sub: "Premium solutions crafted for growth-focused brands. We transform vision into reality with precision and artistry.",
    cta: "Get Started Today",
  },
  about: {
    title: "About Us",
    body: "Founded with a passion for excellence, we've helped over 500 businesses transform their digital presence. Our team combines decades of expertise with cutting-edge innovation.",
  },
  services: [
    { icon: "⚡", title: "Strategy & Consulting", desc: "Data-driven strategies that accelerate growth and maximize ROI across all channels." },
    { icon: "✦", title: "Brand Identity", desc: "Distinctive visual identities that communicate your values and captivate your audience." },
    { icon: "◈", title: "Digital Experience", desc: "Immersive digital experiences that convert visitors into loyal customers." },
    { icon: "◉", title: "Growth Marketing", desc: "Performance marketing campaigns designed to scale your business intelligently." },
  ],
  testimonials: [
    { name: "Sarah Chen", role: "CEO, Luminary Co.", text: "Exceptional results from day one. Revenue increased 340% within 6 months.", avatar: "SC" },
    { name: "Marcus Webb", role: "Founder, Apex Studios", text: "The most professional team we've worked with. Absolutely world-class.", avatar: "MW" },
    { name: "Priya Nair", role: "CMO, Nexus Group", text: "They didn't just meet our expectations — they redefined them.", avatar: "PN" },
  ],
  faq: [
    { q: "How long does onboarding take?", a: "Typically 2-3 business days. We move fast without cutting corners." },
    { q: "Do you work with startups?", a: "Absolutely. We love working with ambitious founders at every stage." },
    { q: "What's your pricing model?", a: "Flexible retainers and project-based pricing. Contact us for a custom quote." },
  ],
  colors: { primary: "#6366f1", secondary: "#ec4899", bg: "#060811" },
  fonts: { heading: "Syne", body: "DM Sans" },
  businessName: "Luminary Studio",
};

const THEMES = ["Luxury","Minimal","Corporate","Creative","Barber","Restaurant","Gym","Tech Startup"];
const TONES = ["Luxury","Minimal","Modern","Bold","Elegant","Playful","Professional","Futuristic"];
const ENHANCE_BTNS = ["✦ More Luxurious","⚡ Add Urgency","◈ Shorter Text","⟳ Improve SEO","★ Gen Z Style","◉ More Emotional"];
const BUSINESS_TYPES = ["Agency","Barbershop","Restaurant","Gym","Tech Startup","Law Firm","Consultancy","E-commerce","Healthcare","Real Estate"];

function Navbar({ page, setPage }) {
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${COLORS.border}`, background: "rgba(6,8,17,0.85)", backdropFilter: "blur(20px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("landing")}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "white" }}>S</div>
        <span style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 17, color: COLORS.text }}>SiteForge <span style={{ color: COLORS.accentGlow }}>AI</span></span>
      </div>
      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {["Features","Pricing","Templates"].map(l => <button key={l} className="nav-link" onClick={() => setPage("landing")}>{l}</button>)}
        <button className="nav-link" onClick={() => setPage("dashboard")}>Dashboard</button>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button className="btn-ghost" style={{ padding: "8px 18px", fontSize: 13 }}>Sign in</button>
        <button className="btn-primary glow-btn" style={{ padding: "9px 20px", fontSize: 13 }} onClick={() => setPage("generate")}>Start Free ↗</button>
      </div>
    </nav>
  );
}

function LandingPage({ setPage }) {
  const [faqOpen, setFaqOpen] = useState(null);
  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <div style={{ minHeight: "92vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 40px 60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: 700, height: 500, background: "radial-gradient(ellipse, rgba(99,102,241,0.18) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "50%", left: "20%", width: 300, height: 300, background: "radial-gradient(ellipse, rgba(236,72,153,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="fade-up" style={{ animationDelay: "0s" }}>
          <span className="tag">✦ AI-Powered Website Builder</span>
        </div>
        <h1 className="fade-up" style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(44px,7vw,88px)", lineHeight: 1.05, marginTop: 28, marginBottom: 24, animationDelay: "0.1s", maxWidth: 900 }}>
          Your website,<br /><span className="gradient-text">built in seconds.</span>
        </h1>
        <p className="fade-up" style={{ fontSize: 19, color: COLORS.muted, maxWidth: 560, lineHeight: 1.7, animationDelay: "0.2s", marginBottom: 40 }}>
          Enter your business name, pick a style, and watch AI generate a stunning, fully-editable website — live.
        </p>
        <div className="fade-up" style={{ display: "flex", gap: 14, alignItems: "center", animationDelay: "0.3s" }}>
          <button className="btn-primary glow-btn" style={{ fontSize: 16, padding: "14px 32px" }} onClick={() => setPage("generate")}>
            Generate My Website ↗
          </button>
          <button className="btn-ghost" onClick={() => setPage("preview")}>View Demo</button>
        </div>
        <p className="fade-up" style={{ marginTop: 20, fontSize: 13, color: COLORS.muted, animationDelay: "0.4s" }}>No credit card required · 3 free generations</p>

        {/* Mockup */}
        <div className="fade-up float" style={{ marginTop: 70, animationDelay: "0.5s", width: "100%", maxWidth: 880, position: "relative" }}>
          <div style={{ borderRadius: 20, overflow: "hidden", border: `1px solid ${COLORS.border}`, background: COLORS.surface, boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 60px rgba(99,102,241,0.15)" }}>
            <div style={{ background: COLORS.card, padding: "12px 16px", display: "flex", gap: 8, alignItems: "center", borderBottom: `1px solid ${COLORS.border}` }}>
              {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
              <div style={{ flex: 1, background: COLORS.surface, borderRadius: 6, padding: "4px 14px", fontSize: 12, color: COLORS.muted, marginLeft: 8, textAlign: "center" }}>siteforge.ai/preview/luminary-studio</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: 420 }}>
              <div style={{ background: COLORS.card, borderRight: `1px solid ${COLORS.border}`, padding: 20 }}>
                <p style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600, letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" }}>Sections</p>
                {["Hero","About","Services","Testimonials","FAQ","Contact"].map((s,i) => (
                  <div key={s} style={{ padding: "8px 12px", borderRadius: 8, marginBottom: 4, background: i === 0 ? "rgba(99,102,241,0.15)" : "transparent", color: i === 0 ? COLORS.accentGlow : COLORS.muted, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ opacity: 0.5 }}>⋮⋮</span>{s}
                  </div>
                ))}
                <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${COLORS.border}` }}>
                  <p style={{ fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>Enhance</p>
                  {["✦ More Luxury","⚡ Add Urgency"].map(b => <div key={b} className="enhance-btn" style={{ marginBottom: 6, display: "block", padding: "6px 10px", borderRadius: 6 }}>{b}</div>)}
                </div>
              </div>
              <div style={{ padding: 32, background: "#0a0e1a" }}>
                <div style={{ background: "linear-gradient(135deg,#6366f1,#ec4899)", height: 160, borderRadius: 14, marginBottom: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <div style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: "white" }}>Luminary Studio</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)" }}>Elevate Your Business to New Heights</div>
                  <div style={{ background: "white", color: "#6366f1", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginTop: 4 }}>Get Started →</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {["Strategy","Branding","Digital","Growth"].map(s => (
                    <div key={s} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ width: 28, height: 28, background: "rgba(99,102,241,0.2)", borderRadius: 6, marginBottom: 8 }} />
                      <div style={{ height: 10, background: COLORS.border, borderRadius: 4, width: "70%", marginBottom: 6 }} />
                      <div style={{ height: 8, background: COLORS.subtle, borderRadius: 4, width: "90%" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ padding: "60px 40px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: COLORS.border, maxWidth: 1100, margin: "0 auto", borderRadius: 20, overflow: "hidden" }}>
        {[["50K+","Websites Generated"],["4.9★","Average Rating"],["2 min","Avg Build Time"],["99%","Uptime SLA"]].map(([val,label]) => (
          <div key={label} style={{ background: COLORS.card, padding: "32px 24px", textAlign: "center" }}>
            <div style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, color: COLORS.accentGlow, marginBottom: 6 }}>{val}</div>
            <div style={{ fontSize: 13, color: COLORS.muted }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="tag">Features</span>
          <h2 style={{ fontFamily: "Syne", fontSize: 44, fontWeight: 800, marginTop: 16, marginBottom: 16 }}>Everything you need to<br /><span className="gradient-text">launch faster</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {[
            { icon: "⚡", title: "AI Generation", desc: "Describe your business and watch AI build a complete, beautiful website in under 2 minutes.", color: "#6366f1" },
            { icon: "✦", title: "Live Editor", desc: "Drag, drop, edit text, swap images, and change colors — all in real-time with instant preview.", color: "#ec4899" },
            { icon: "◈", title: "AI Enhancements", desc: 'One-click prompts like "Make it luxurious" or "Add urgency" refine your copy instantly.', color: "#10b981" },
            { icon: "◉", title: "Template Library", desc: "8 industry-specific themes: Gym, Restaurant, Barber, Tech Startup, and more.", color: "#f59e0b" },
            { icon: "▲", title: "Publish & Export", desc: "Download HTML, publish with a public link, or connect your own domain in seconds.", color: "#8b5cf6" },
            { icon: "⬡", title: "Credits System", desc: "Flexible pay-as-you-go and subscription plans. Start free, scale as you grow.", color: "#06b6d4" },
          ].map(f => (
            <div key={f.title} className="card" style={{ transition: "all 0.3s", cursor: "default" }} onMouseEnter={e => e.currentTarget.style.borderColor = f.color + "55"} onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.border}>
              <div style={{ width: 44, height: 44, background: f.color + "22", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <span className="tag">Templates</span>
          <h2 style={{ fontFamily: "Syne", fontSize: 40, fontWeight: 800, marginTop: 16 }}>Built for every industry</h2>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          {THEMES.map(t => (
            <div key={t} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "10px 20px", fontSize: 14, cursor: "pointer", transition: "all 0.2s", color: COLORS.muted }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.accent; e.currentTarget.style.color = COLORS.accentGlow; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.muted; }}>
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="tag">Pricing</span>
          <h2 style={{ fontFamily: "Syne", fontSize: 40, fontWeight: 800, marginTop: 16, marginBottom: 12 }}>Simple, transparent pricing</h2>
          <p style={{ color: COLORS.muted, fontSize: 16 }}>No hidden fees. Cancel anytime.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 860, margin: "0 auto" }}>
          {[
            { name: "Free", price: "$0", period: "/mo", features: ["3 generations","Basic templates","HTML export","Public link"], cta: "Start Free", accent: COLORS.border, popular: false },
            { name: "Pro", price: "$29", period: "/mo", features: ["Unlimited generations","All templates","Custom domain","AI Enhancements","Priority support"], cta: "Start Pro", accent: COLORS.accent, popular: true },
            { name: "Agency", price: "$99", period: "/mo", features: ["Everything in Pro","10 team seats","White-label","Client management","API access"], cta: "Contact Sales", accent: COLORS.border, popular: false },
          ].map(p => (
            <div key={p.name} className="card" style={{ position: "relative", border: p.popular ? `1px solid ${COLORS.accent}` : `1px solid ${COLORS.border}`, boxShadow: p.popular ? "0 0 40px rgba(99,102,241,0.2)" : "none" }}>
              {p.popular && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "white", padding: "4px 14px", borderRadius: 20, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>Most Popular</div>}
              <div style={{ fontFamily: "Syne", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{p.name}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 20 }}>
                <span style={{ fontFamily: "Syne", fontSize: 40, fontWeight: 800, color: p.popular ? COLORS.accentGlow : COLORS.text }}>{p.price}</span>
                <span style={{ color: COLORS.muted, fontSize: 14 }}>{p.period}</span>
              </div>
              {p.features.map(f => (
                <div key={f} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, fontSize: 14, color: COLORS.muted }}>
                  <span style={{ color: COLORS.green, fontSize: 16 }}>✓</span>{f}
                </div>
              ))}
              <button className={p.popular ? "btn-primary" : "btn-ghost"} style={{ width: "100%", marginTop: 20, justifyContent: "center" }} onClick={() => setPage("generate")}>{p.cta}</button>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 50 }}>Loved by founders worldwide</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {[
            { name: "Alex Rivera", role: "Founder, Drift Studio", text: "I launched my agency website in 4 minutes. Clients thought I paid $15k for it.", stars: 5 },
            { name: "Yuki Tanaka", role: "CEO, Bloom Co.", text: "The AI enhancements are genuinely magic. 'Make it more luxurious' transformed our entire brand tone.", stars: 5 },
            { name: "Omar Hassan", role: "Barber & Entrepreneur", text: "Built my barbershop site over lunch. Booked 12 new clients the same week.", stars: 5 },
          ].map(t => (
            <div key={t.name} className="card">
              <div style={{ color: "#f59e0b", marginBottom: 12, fontSize: 14 }}>{"★".repeat(t.stars)}</div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.text, marginBottom: 20 }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "white" }}>{t.name.split(" ").map(n=>n[0]).join("")}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: COLORS.muted, fontSize: 12 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div style={{ padding: "60px 40px", maxWidth: 700, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "Syne", fontSize: 36, fontWeight: 800, textAlign: "center", marginBottom: 40 }}>FAQ</h2>
        {[
          { q: "Do I need coding skills?", a: "Zero. SiteForge AI handles everything — you just describe your business and we do the rest." },
          { q: "Can I edit the generated site?", a: "Yes! Our live editor lets you change text, colors, images, and layout with drag-and-drop." },
          { q: "Will my site rank on Google?", a: "Every generated site comes with SEO-optimized copy, meta tags, and clean code structure." },
          { q: "Can I use a custom domain?", a: "Yes, on Pro and Agency plans you can connect any domain in under 60 seconds." },
        ].map((f,i) => (
          <div key={f.q} style={{ borderBottom: `1px solid ${COLORS.border}`, padding: "20px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontSize: 15, fontWeight: 500 }} onClick={() => setFaqOpen(faqOpen===i?null:i)}>
              {f.q}
              <span style={{ color: COLORS.accent, fontSize: 18, transform: faqOpen===i?"rotate(45deg)":"none", transition: "transform 0.2s" }}>+</span>
            </div>
            {faqOpen===i && <p style={{ marginTop: 12, color: COLORS.muted, fontSize: 14, lineHeight: 1.7 }}>{f.a}</p>}
          </div>
        ))}
      </div>

      {/* CTA Footer */}
      <div style={{ padding: "100px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 400, background: "radial-gradient(ellipse,rgba(99,102,241,0.2) 0%,transparent 70%)", pointerEvents: "none" }} />
        <h2 style={{ fontFamily: "Syne", fontSize: 52, fontWeight: 800, marginBottom: 20, lineHeight: 1.1 }}>Ready to build your<br /><span className="gradient-text">dream website?</span></h2>
        <p style={{ color: COLORS.muted, fontSize: 17, marginBottom: 36 }}>Join 50,000+ businesses already using SiteForge AI.</p>
        <button className="btn-primary glow-btn" style={{ fontSize: 17, padding: "16px 40px" }} onClick={() => setPage("generate")}>Generate My Website — Free ↗</button>
        <p style={{ marginTop: 16, color: COLORS.muted, fontSize: 13 }}>3 free generations. No credit card needed.</p>
        <div style={{ marginTop: 60, borderTop: `1px solid ${COLORS.border}`, paddingTop: 32, display: "flex", justifyContent: "center", gap: 32, color: COLORS.muted, fontSize: 13 }}>
          {["Privacy","Terms","Blog","Twitter","Contact"].map(l => <span key={l} style={{ cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e=>e.target.style.color=COLORS.text} onMouseLeave={e=>e.target.style.color=COLORS.muted}>{l}</span>)}
        </div>
      </div>
    </div>
  );
}

function GeneratePage({ setPage, setSiteData }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", type: "", desc: "", tone: "", reviews: "", colors: "" });
  const [generating, setGenerating] = useState(false);
  const [loadMsg, setLoadMsg] = useState(0);
  const [progress, setProgress] = useState(0);
  const msgs = ["Analyzing your business...", "Crafting hero section...", "Writing compelling copy...", "Choosing color palette...", "Building responsive layout...", "Finalizing your site..."];

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const generate = async () => {
    setGenerating(true);
    setProgress(0);
    let msg = 0;
    const iv = setInterval(() => {
      msg++;
      setLoadMsg(msg % msgs.length);
      setProgress(p => Math.min(p + 16, 95));
    }, 900);
    await new Promise(r => setTimeout(r, 5500));
    clearInterval(iv);
    setProgress(100);
    await new Promise(r => setTimeout(r, 400));
    setSiteData({ ...MOCK_SITE_DATA, businessName: form.name || "Your Business", colors: form.colors ? { primary: "#6366f1", secondary: "#ec4899", bg: "#060811" } : MOCK_SITE_DATA.colors });
    setPage("preview");
  };

  if (generating) return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32 }}>
      <div style={{ position: "relative", width: 90, height: 90 }}>
        <div style={{ position: "absolute", inset: 0, border: `3px solid ${COLORS.border}`, borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 0, border: `3px solid ${COLORS.accent}`, borderRadius: "50%", borderBottomColor: "transparent", animation: "spin 1s linear infinite" }} />
        <div style={{ position: "absolute", inset: "18px", background: "rgba(99,102,241,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>⚡</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Building your website</p>
        <p style={{ color: COLORS.muted, fontSize: 15, minHeight: 24 }}>{msgs[loadMsg]}</p>
      </div>
      <div style={{ width: 320, background: COLORS.card, borderRadius: 100, height: 6, overflow: "hidden", border: `1px solid ${COLORS.border}` }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,#6366f1,#ec4899)", width: `${progress}%`, borderRadius: 100, transition: "width 0.8s ease" }} />
      </div>
      <p style={{ color: COLORS.muted, fontSize: 12 }}>{progress}% complete</p>
    </div>
  );

  return (
    <div style={{ maxWidth: 620, margin: "100px auto 60px", padding: "0 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="tag">AI Generator</span>
        <h1 style={{ fontFamily: "Syne", fontSize: 38, fontWeight: 800, marginTop: 16, marginBottom: 10 }}>Build your website</h1>
        <p style={{ color: COLORS.muted, fontSize: 15 }}>Answer a few questions — AI handles the rest.</p>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", gap: 0, marginBottom: 40, position: "relative" }}>
        <div style={{ position: "absolute", top: 16, left: "8%", right: "8%", height: 1, background: COLORS.border }} />
        {[1,2,3].map(s => (
          <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, position: "relative", zIndex: 1 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: s<=step ? "linear-gradient(135deg,#6366f1,#818cf8)" : COLORS.card, border: `1px solid ${s<=step ? "transparent" : COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>{s < step ? "✓" : s}</div>
            <p style={{ fontSize: 11, color: s<=step?COLORS.text:COLORS.muted, textAlign: "center" }}>{["Business Info","Style & Tone","Extras"][s-1]}</p>
          </div>
        ))}
      </div>

      <div className="card">
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 8 }}>Business Name *</label>
              <input className="input-field" placeholder="e.g. Luminary Studio" value={form.name} onChange={e=>update("name",e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 8 }}>Business Type *</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8 }}>
                {BUSINESS_TYPES.map(t => <button key={t} className={`step-btn${form.type===t?" selected":""}`} onClick={() => update("type",t)}>{t}</button>)}
              </div>
            </div>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 8 }}>Short Description *</label>
              <textarea className="input-field" rows={3} placeholder="What does your business do? Who do you serve?" value={form.desc} onChange={e=>update("desc",e.target.value)} style={{ resize: "vertical" }} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 12 }}>Tone / Style *</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
                {TONES.map(t => <button key={t} className={`step-btn${form.tone===t?" selected":""}`} onClick={() => update("tone",t)} style={{ textAlign: "center", padding: "12px 8px" }}>{t}</button>)}
              </div>
            </div>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 8 }}>Color Preference</label>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[["Indigo","#6366f1"],["Rose","#e11d48"],["Emerald","#10b981"],["Amber","#f59e0b"],["Sky","#0ea5e9"],["Purple","#8b5cf6"]].map(([name,hex]) => (
                  <div key={name} onClick={() => update("colors",hex)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: hex, border: form.colors===hex ? "3px solid white" : "2px solid transparent", boxShadow: form.colors===hex ? `0 0 12px ${hex}66` : "none", transition: "all 0.2s" }} />
                    <span style={{ fontSize: 11, color: COLORS.muted }}>{name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 8 }}>Template</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
                {THEMES.map(t => <button key={t} className="step-btn" style={{ textAlign: "center", fontSize: 12, padding: "10px 8px" }}>{t}</button>)}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ fontSize: 13, color: COLORS.muted, display: "block", marginBottom: 8 }}>Customer Reviews (optional)</label>
              <textarea className="input-field" rows={3} placeholder="Paste any real reviews or testimonials..." value={form.reviews} onChange={e=>update("reviews",e.target.value)} style={{ resize: "vertical" }} />
            </div>
            <div className="card" style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)" }}>
              <p style={{ fontSize: 14, color: COLORS.text, fontWeight: 600, marginBottom: 8 }}>✦ AI will generate for you:</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {["Hero headline & copy","About section","4 service cards","3 testimonials","FAQ (5 questions)","Contact section","Color palette","SEO meta tags"].map(i => (
                  <div key={i} style={{ fontSize: 13, color: COLORS.muted, display: "flex", gap: 8 }}><span style={{ color: COLORS.green }}>✓</span>{i}</div>
                ))}
              </div>
            </div>
            <div style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 12, padding: 16 }}>
              <p style={{ fontSize: 13, color: COLORS.green }}>✦ Your site will be ready in ~2 minutes</p>
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, paddingTop: 20, borderTop: `1px solid ${COLORS.border}` }}>
          {step > 1 ? <button className="btn-ghost" onClick={() => setStep(s=>s-1)}>← Back</button> : <div />}
          {step < 3
            ? <button className="btn-primary" onClick={() => setStep(s=>s+1)}>Continue →</button>
            : <button className="btn-primary glow-btn" onClick={generate} style={{ padding: "12px 28px" }}>⚡ Generate My Website</button>
          }
        </div>
      </div>
    </div>
  );
}

function PreviewPage({ siteData, setPage }) {
  const site = siteData || MOCK_SITE_DATA;
  const [mobile, setMobile] = useState(false);
  const [enhancing, setEnhancing] = useState(null);
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => { setToastMsg(msg); setTimeout(() => setToastMsg(""), 2500); };

  const handleEnhance = async (btn) => {
    setEnhancing(btn);
    await new Promise(r => setTimeout(r, 1800));
    setEnhancing(null);
    showToast(`✦ Applied: "${btn}"`);
  };

  return (
    <div style={{ paddingTop: 64, display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "calc(100vh - 64px)" }}>
      {/* Toast */}
      {toastMsg && <div style={{ position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)", background: COLORS.accent, color: "white", padding: "12px 24px", borderRadius: 12, fontSize: 14, fontWeight: 500, zIndex: 999, boxShadow: "0 8px 32px rgba(99,102,241,0.4)", whiteSpace: "nowrap" }}>{toastMsg}</div>}

      {/* Sidebar */}
      <div style={{ borderRight: `1px solid ${COLORS.border}`, background: COLORS.surface, padding: 20, overflowY: "auto", height: "calc(100vh - 64px)", position: "sticky", top: 64 }}>
        <p style={{ fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 14 }}>Sections</p>
        {["Hero","About","Services","Testimonials","FAQ","Contact"].map(s => (
          <div key={s} style={{ padding: "9px 12px", borderRadius: 8, marginBottom: 4, background: "transparent", color: COLORS.muted, fontSize: 13, display: "flex", alignItems: "center", gap: 8, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(99,102,241,0.1)"; e.currentTarget.style.color = COLORS.text; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = COLORS.muted; }}>
            <span style={{ opacity: 0.4, fontSize: 11 }}>⠿</span>{s}
          </div>
        ))}
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${COLORS.border}` }}>
          <p style={{ fontSize: 11, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>AI Enhance</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {ENHANCE_BTNS.map(b => (
              <button key={b} className="enhance-btn" style={{ textAlign: "left", padding: "8px 12px", borderRadius: 8, opacity: enhancing===b?0.6:1 }} onClick={() => handleEnhance(b)}>
                {enhancing===b ? <span style={{ animation: "pulse 1s infinite" }}>Enhancing...</span> : b}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", gap: 10 }}>
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 13 }} onClick={() => showToast("✦ Site published!")}>Publish Site ↗</button>
          <button className="btn-ghost" style={{ width: "100%", fontSize: 13 }} onClick={() => showToast("Downloading HTML...")}>Download HTML</button>
          <button className="btn-ghost" style={{ width: "100%", fontSize: 13 }} onClick={() => showToast("Share link copied!")}>Share Link</button>
        </div>
      </div>

      {/* Preview Canvas */}
      <div style={{ background: "#080c18", padding: "24px", overflowY: "auto", height: "calc(100vh - 64px)" }}>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
          <button className={`btn-ghost`} style={{ fontSize: 12, padding: "6px 16px", background: !mobile ? "rgba(99,102,241,0.15)" : "transparent", borderColor: !mobile ? COLORS.accent : COLORS.border, color: !mobile ? COLORS.accentGlow : COLORS.muted }} onClick={() => setMobile(false)}>🖥 Desktop</button>
          <button className={`btn-ghost`} style={{ fontSize: 12, padding: "6px 16px", background: mobile ? "rgba(99,102,241,0.15)" : "transparent", borderColor: mobile ? COLORS.accent : COLORS.border, color: mobile ? COLORS.accentGlow : COLORS.muted }} onClick={() => setMobile(true)}>📱 Mobile</button>
        </div>

        <div style={{ maxWidth: mobile ? 390 : "100%", margin: "0 auto", background: "#0a0e1a", borderRadius: 16, border: `1px solid ${COLORS.border}`, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          {/* Preview Hero */}
          <div className="preview-section" style={{ background: "linear-gradient(135deg,#0d1117 0%,#111827 100%)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, right: 0, width: 400, height: 400, background: "radial-gradient(ellipse,rgba(99,102,241,0.2) 0%,transparent 70%)", pointerEvents: "none" }} />
            <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48, position: "relative" }}>
              <span style={{ fontFamily: "Syne", fontSize: 18, fontWeight: 700 }}>{site.businessName}</span>
              {!mobile && <div style={{ display: "flex", gap: 24, fontSize: 13, color: COLORS.muted }}>
                {["Services","About","Contact"].map(l => <span key={l}>{l}</span>)}
              </div>}
              <button style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "white", border: "none", padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Book Now</button>
            </nav>
            <div style={{ maxWidth: 600 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: COLORS.accentGlow, marginBottom: 16 }}>✦ Premium Agency</div>
              <h1 style={{ fontFamily: "Syne", fontSize: mobile?"32px":"52px", fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>{site.hero.headline}</h1>
              <p style={{ color: COLORS.muted, fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>{site.hero.sub}</p>
              <div style={{ display: "flex", gap: 12 }}>
                <button style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "white", border: "none", padding: "12px 28px", borderRadius: 10, fontSize: 15, fontWeight: 500, cursor: "pointer" }}>{site.hero.cta} →</button>
                <button style={{ background: "transparent", color: COLORS.muted, border: `1px solid ${COLORS.border}`, padding: "12px 24px", borderRadius: 10, fontSize: 15, cursor: "pointer" }}>See Work</button>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="preview-section">
            <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "1fr 1fr", gap: 40, alignItems: "center" }}>
              <div>
                <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: COLORS.accentGlow }}>{site.about.title}</span>
                <p style={{ fontSize: mobile ? 14 : 16, color: COLORS.muted, lineHeight: 1.8, marginTop: 12 }}>{site.about.body}</p>
              </div>
              {!mobile && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[["500+","Clients"],["12yr","Experience"],["98%","Retention"],["4.9★","Rating"]].map(([n,l]) => (
                  <div key={l} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "20px 16px", textAlign: "center" }}>
                    <div style={{ fontFamily: "Syne", fontSize: 24, fontWeight: 800, color: COLORS.accentGlow }}>{n}</div>
                    <div style={{ color: COLORS.muted, fontSize: 12 }}>{l}</div>
                  </div>
                ))}
              </div>}
            </div>
          </div>

          {/* Services */}
          <div className="preview-section">
            <h2 style={{ fontFamily: "Syne", fontSize: 28, fontWeight: 800, marginBottom: 8, textAlign: "center" }}>Our Services</h2>
            <p style={{ color: COLORS.muted, textAlign: "center", fontSize: 14, marginBottom: 32 }}>Everything you need to grow</p>
            <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(2,1fr)", gap: 14 }}>
              {site.services.map(s => (
                <div key={s.title} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, transition: "all 0.2s" }}>
                  <div style={{ fontSize: 24, marginBottom: 10 }}>{s.icon}</div>
                  <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{s.title}</h3>
                  <p style={{ color: COLORS.muted, fontSize: 13, lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="preview-section" style={{ background: "rgba(99,102,241,0.04)" }}>
            <h2 style={{ fontFamily: "Syne", fontSize: 28, fontWeight: 800, marginBottom: 28, textAlign: "center" }}>What Clients Say</h2>
            <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr" : "repeat(3,1fr)", gap: 14 }}>
              {site.testimonials.map(t => (
                <div key={t.name} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
                  <div style={{ color: "#f59e0b", marginBottom: 10, fontSize: 13 }}>★★★★★</div>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: COLORS.text, marginBottom: 16 }}>"{t.text}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "white" }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</div>
                      <div style={{ color: COLORS.muted, fontSize: 11 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="preview-section">
            <h2 style={{ fontFamily: "Syne", fontSize: 28, fontWeight: 800, marginBottom: 24, textAlign: "center" }}>FAQ</h2>
            {site.faq.map(f => (
              <div key={f.q} style={{ borderBottom: `1px solid ${COLORS.border}`, padding: "16px 0" }}>
                <p style={{ fontWeight: 500, fontSize: 14, marginBottom: 8 }}>{f.q}</p>
                <p style={{ color: COLORS.muted, fontSize: 13, lineHeight: 1.7 }}>{f.a}</p>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="preview-section" style={{ textAlign: "center", background: "linear-gradient(135deg,rgba(99,102,241,0.08),rgba(236,72,153,0.04))" }}>
            <h2 style={{ fontFamily: "Syne", fontSize: 32, fontWeight: 800, marginBottom: 12 }}>Let's Work Together</h2>
            <p style={{ color: COLORS.muted, marginBottom: 28, fontSize: 15 }}>Ready to elevate your brand? Let's talk.</p>
            <input className="input-field" placeholder="Your email address" style={{ maxWidth: 340, marginBottom: 12 }} />
            <br />
            <button style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "white", border: "none", padding: "13px 32px", borderRadius: 10, fontSize: 15, fontWeight: 500, cursor: "pointer", marginTop: 8 }}>Send Message ↗</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardPage({ setPage }) {
  const projects = [
    { name: "Luminary Studio", type: "Agency", status: "Published", date: "May 19", views: 1243 },
    { name: "Apex Barbershop", type: "Barber", status: "Draft", date: "May 17", views: 0 },
    { name: "Zenith Gym", type: "Gym", status: "Published", date: "May 12", views: 347 },
  ];
  return (
    <div style={{ maxWidth: 1100, margin: "80px auto 0", padding: "40px 32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
        <div>
          <h1 style={{ fontFamily: "Syne", fontSize: 32, fontWeight: 800, marginBottom: 4 }}>Dashboard</h1>
          <p style={{ color: COLORS.muted, fontSize: 14 }}>Manage all your generated websites</p>
        </div>
        <button className="btn-primary glow-btn" onClick={() => setPage("generate")}>+ New Website</button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 40 }}>
        {[["3","Total Sites","◈"],["2","Published","◉"],["1,590","Total Views","▲"],["7","Credits Left","⚡"]].map(([val,label,icon]) => (
          <div key={label} className="card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 44, background: "rgba(99,102,241,0.15)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{icon}</div>
            <div>
              <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, color: COLORS.accentGlow }}>{val}</div>
              <div style={{ color: COLORS.muted, fontSize: 12 }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 15 }}>Your Sites</p>
          <button className="btn-ghost" style={{ fontSize: 12, padding: "6px 14px" }}>View All</button>
        </div>
        {projects.map((p, i) => (
          <div key={p.name} style={{ padding: "18px 24px", borderBottom: i<projects.length-1 ? `1px solid ${COLORS.border}` : "none", display: "flex", alignItems: "center", gap: 16, transition: "background 0.2s", cursor: "pointer" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(99,102,241,0.04)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div style={{ width: 42, height: 42, background: "linear-gradient(135deg,#6366f1,#ec4899)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: "white" }}>{p.name[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{p.name}</div>
              <div style={{ color: COLORS.muted, fontSize: 12 }}>{p.type} · {p.date}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ background: p.status==="Published"?"rgba(16,185,129,0.15)":"rgba(107,114,128,0.15)", color: p.status==="Published"?COLORS.green:COLORS.muted, padding: "3px 12px", borderRadius: 20, fontSize: 12 }}>{p.status}</span>
              {p.views > 0 && <span style={{ color: COLORS.muted, fontSize: 12 }}>👁 {p.views.toLocaleString()}</span>}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-ghost" style={{ fontSize: 12, padding: "6px 12px" }} onClick={() => setPage("preview")}>Edit</button>
              <button className="btn-primary" style={{ fontSize: 12, padding: "6px 14px" }}>View →</button>
            </div>
          </div>
        ))}
      </div>

      {/* Upgrade card */}
      <div style={{ marginTop: 24, padding: 28, borderRadius: 16, background: "linear-gradient(135deg,rgba(99,102,241,0.15),rgba(236,72,153,0.1))", border: "1px solid rgba(99,102,241,0.3)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <p style={{ fontFamily: "Syne", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Upgrade to Pro ✦</p>
          <p style={{ color: COLORS.muted, fontSize: 14 }}>Unlimited generations, custom domain, AI enhancements & more</p>
        </div>
        <button className="btn-primary glow-btn" style={{ whiteSpace: "nowrap" }}>Upgrade — $29/mo →</button>
      </div>
    </div>
  );
}

export default function SiteForgeAI() {
  const [page, setPage] = useState("landing");
  const [siteData, setSiteData] = useState(null);

  return (
    <>
      <style>{css}</style>
      <Navbar page={page} setPage={setPage} />
      {page === "landing" && <LandingPage setPage={setPage} />}
      {page === "generate" && <GeneratePage setPage={setPage} setSiteData={setSiteData} />}
      {page === "preview" && <PreviewPage siteData={siteData} setPage={setPage} />}
      {page === "dashboard" && <DashboardPage setPage={setPage} />}
    </>
  );
}
