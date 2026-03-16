import { useState, useEffect, useRef } from "react";

const FEATURES = [
  { icon: "⚡", label: "Alert Triage", desc: "Every alert triaged in under 4 seconds. Severity, MITRE mapping, and remediation steps — automatically.", color: "#3B82F6" },
  { icon: "🔍", label: "Threat Intel", desc: "Instant intelligence on any threat actor, malware, CVE, or suspicious IP. No analyst required.", color: "#8B5CF6" },
  { icon: "📋", label: "IR Playbooks", desc: "Auto-generated 5-phase incident response playbooks tailored to your exact incident type.", color: "#06B6D4" },
  { icon: "🤖", label: "Chat Analyst", desc: "Ask anything. Your AI security expert — available 24/7, never burns out, never misses a shift.", color: "#10B981" },
];

const STATS = [
  { value: "4s", label: "Avg triage time" },
  { value: "91%", label: "Faster than manual" },
  { value: "96%", label: "Cost savings" },
  { value: "24/7", label: "Coverage" },
];

const COMPETITORS = [
  { name: "Darktrace",    price: "$30,000+/yr", smb: false, triage: true,  books: false, afford: false },
  { name: "CrowdStrike",  price: "$15,000+/yr", smb: false, triage: true,  books: true,  afford: false },
  { name: "SentinelOne",  price: "$12,000+/yr", smb: false, triage: true,  books: false, afford: false },
  { name: "AEGIS-AI",     price: "$299+/mo",    smb: true,  triage: true,  books: true,  afford: true, us: true },
];

const PLANS = [
  { name: "Starter", price: 299, yearPrice: 249, color: "#3B82F6", tag: "For lean IT teams",
    features: ["500 AI triages/month", "Threat Intel queries", "IR Playbook generator", "1 user seat", "Email support"] },
  { name: "Team", price: 799, yearPrice: 649, color: "#8B5CF6", popular: true, tag: "Most popular for SMBs",
    features: ["5,000 AI triages/month", "SIEM connectors", "Custom playbooks", "5 seats + API access", "Priority support", "MITRE ATT&CK mapping"] },
  { name: "Growth", price: 1999, yearPrice: 1649, color: "#06B6D4", tag: "Serious security ops",
    features: ["Unlimited triages", "All SIEM connectors", "White-label option", "15 seats + SLA", "Dedicated CSM", "SSO / SAML"] },
];

const TESTIMONIALS = [
  { name: "Marcus T.", role: "IT Director, FinTech Co.", text: "We replaced a $45K/year SOC contract with AEGIS-AI at $799/month. Same coverage. 10× faster response.", stars: 5 },
  { name: "Priya S.", role: "CISO, 200-person SaaS", text: "Our team of 2 now handles what used to require a 6-person SOC. The alert triage alone saves us 4 hours a day.", stars: 5 },
  { name: "Derek W.", role: "CTO, Healthcare SMB", text: "HIPAA compliance was a nightmare. AEGIS-AI generates our IR playbooks automatically. Auditors love it.", stars: 5 },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimSection({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      ...style,
    }}>{children}</div>
  );
}

export default function Landing() {
  const [billing, setBilling] = useState("monthly");
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(p => p + 1), 80);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveFeature(p => (p + 1) % FEATURES.length), 3200);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div style={{ background: "#05080F", minHeight: "100vh", fontFamily: "'DM Mono', 'Fira Code', monospace", color: "#E8EDF5", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; } ::-webkit-scrollbar-track { background: #05080F; } ::-webkit-scrollbar-thumb { background: #1E3A5F; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:none; } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        @keyframes flicker { 0%,98%,100%{opacity:1} 99%{opacity:.85} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes gradShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        .nav-link { color:#64748B; text-decoration:none; font-size:12px; letter-spacing:2px; transition:color .2s; }
        .nav-link:hover { color:#E8EDF5; }
        .cta-btn { background:linear-gradient(135deg,#1D4ED8,#3B82F6); border:none; color:#fff; cursor:pointer; font-family:inherit; font-size:12px; letter-spacing:2px; font-weight:500; transition:all .2s; }
        .cta-btn:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(59,130,246,.4); }
        .ghost-btn { background:transparent; border:1px solid #1E3A5F; color:#64748B; cursor:pointer; font-family:inherit; font-size:12px; letter-spacing:2px; transition:all .2s; }
        .ghost-btn:hover { border-color:#3B82F6; color:#E8EDF5; }
        .plan-card { transition:transform .25s, box-shadow .25s; }
        .plan-card:hover { transform:translateY(-6px); }
        .feat-pill { cursor:pointer; transition:all .2s; }
        .feat-pill:hover { border-color:#3B82F6 !important; color:#E8EDF5 !important; }
        .comp-row:hover { background:rgba(59,130,246,.04) !important; }
        input { font-family:inherit; }
        input::placeholder { color:#334155; }
        .grid-bg { background-image: linear-gradient(rgba(59,130,246,.04) 1px,transparent 1px), linear-gradient(90deg,rgba(59,130,246,.04) 1px,transparent 1px); background-size:48px 48px; }
      `}</style>

      {/* Scanline */}
      <div style={{ position:"fixed", top:0, left:0, right:0, bottom:0, pointerEvents:"none", zIndex:9999, overflow:"hidden" }}>
        <div style={{ position:"absolute", left:0, right:0, height:2, background:"rgba(59,130,246,.06)", animation:"scanline 6s linear infinite" }} />
      </div>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, borderBottom:"1px solid rgba(255,255,255,.04)", background:"rgba(5,8,15,.9)", backdropFilter:"blur(16px)", padding:"0 40px", height:60, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:20 }}>🛡</span>
          <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:"#fff", letterSpacing:1 }}>AEGIS-AI</span>
        </div>
        <div style={{ display:"flex", gap:32, alignItems:"center" }}>
          {["Product","Pricing","Integrations","Docs"].map(l => <a key={l} href="#" className="nav-link">{l}</a>)}
          <button className="cta-btn" style={{ padding:"8px 20px", borderRadius:4 }}>START FREE →</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="grid-bg" style={{ paddingTop:140, paddingBottom:100, paddingLeft:40, paddingRight:40, maxWidth:1100, margin:"0 auto", position:"relative" }}>
        {/* Glow orb */}
        <div style={{ position:"absolute", top:80, right:-100, width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle, rgba(59,130,246,.12) 0%, transparent 70%)", pointerEvents:"none" }} />

        <AnimSection delay={0}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, border:"1px solid rgba(59,130,246,.25)", background:"rgba(59,130,246,.06)", padding:"6px 16px", borderRadius:2, marginBottom:28 }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:"#3B82F6", animation:"pulse 1.2s infinite" }} />
            <span style={{ fontSize:10, color:"#3B82F6", letterSpacing:3, fontWeight:500 }}>AI-POWERED SOC · NOW IN BETA</span>
          </div>
        </AnimSection>

        <AnimSection delay={0.1}>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(42px,6vw,78px)", fontWeight:800, lineHeight:1.05, marginBottom:24, letterSpacing:-1 }}>
            Your AI Security<br />
            <span style={{ background:"linear-gradient(90deg,#3B82F6,#06B6D4,#8B5CF6)", backgroundSize:"200%", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation:"gradShift 4s ease infinite" }}>
              Operations Center
            </span>
            <br />for $299/month.
          </h1>
        </AnimSection>

        <AnimSection delay={0.2}>
          <p style={{ fontSize:16, color:"#64748B", lineHeight:1.7, maxWidth:560, marginBottom:40, fontFamily:"'DM Mono',monospace", fontWeight:300 }}>
            Enterprise-grade AI threat detection, alert triage, and incident response — built for SMBs who can't afford a $30K/year SOC. No team required.
          </p>
        </AnimSection>

        <AnimSection delay={0.3}>
          <form onSubmit={handleSubmit} style={{ display:"flex", gap:8, maxWidth:480, marginBottom:20 }}>
            <input
              value={email} onChange={e => setEmail(e.target.value)}
              placeholder="your@company.com"
              type="email"
              style={{ flex:1, background:"rgba(255,255,255,.03)", border:"1px solid #1E3A5F", color:"#E8EDF5", padding:"14px 18px", borderRadius:4, fontSize:13, outline:"none" }}
            />
            <button type="submit" className="cta-btn" style={{ padding:"14px 24px", borderRadius:4, whiteSpace:"nowrap" }}>
              {submitted ? "✓ YOU'RE IN" : "GET FREE ACCESS →"}
            </button>
          </form>
          <p style={{ fontSize:11, color:"#334155", letterSpacing:1 }}>No credit card · 5 free triages/day · Cancel anytime</p>
        </AnimSection>

        {/* Live alert ticker */}
        <AnimSection delay={0.5} style={{ marginTop:56 }}>
          <div style={{ border:"1px solid #0F2440", background:"#05080F", borderRadius:6, overflow:"hidden", maxWidth:680 }}>
            <div style={{ padding:"10px 16px", borderBottom:"1px solid #0F2440", display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#3B82F6", animation:"pulse 1s infinite" }} />
              <span style={{ fontSize:9, color:"#3B82F6", letterSpacing:3, fontWeight:500 }}>AEGIS-AI · LIVE DEMO · PROCESSING</span>
            </div>
            <div style={{ padding:"16px 20px", fontFamily:"'DM Mono',monospace", fontSize:12 }}>
              {[
                { label:"ALERT",  val:"Unusual outbound traffic from 192.168.1.45 → 185.220.101.47:4444", color:"#EF4444" },
                { label:"AI →",   val:"Analyzing... C2 communication pattern detected. Confidence: 94%", color:"#F59E0B" },
                { label:"MITRE",  val:"TA0011 · Command & Control · T1071.001 Web Protocols", color:"#8B5CF6" },
                { label:"ACTION", val:"Isolate host immediately. Block egress to 185.220.101.0/24", color:"#34D399" },
              ].map((l, i) => (
                <div key={i} style={{ display:"flex", gap:12, marginBottom:8, opacity: tick > i * 12 ? 1 : 0, transition:"opacity .4s" }}>
                  <span style={{ color:l.color, minWidth:52, fontSize:10, letterSpacing:1 }}>{l.label}</span>
                  <span style={{ color: i === 3 ? l.color : "#64748B" }}>{l.val}</span>
                </div>
              ))}
              {tick > 52 && (
                <div style={{ borderTop:"1px solid #0F2440", marginTop:10, paddingTop:10, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:10, color:"#334155" }}>Response time</span>
                  <span style={{ color:"#34D399", fontWeight:500, fontSize:13 }}>3.8 seconds ✓</span>
                </div>
              )}
            </div>
          </div>
        </AnimSection>
      </section>

      {/* STATS BAR */}
      <div style={{ borderTop:"1px solid #0F2440", borderBottom:"1px solid #0F2440", background:"#070C14" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px", display:"grid", gridTemplateColumns:"repeat(4,1fr)" }}>
          {STATS.map((s, i) => (
            <AnimSection key={i} delay={i * 0.08}>
              <div style={{ padding:"28px 0", textAlign:"center", borderRight: i < 3 ? "1px solid #0F2440" : "none" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:40, fontWeight:800, color:"#3B82F6", lineHeight:1 }}>{s.value}</div>
                <div style={{ fontSize:10, color:"#334155", letterSpacing:2, marginTop:8 }}>{s.label.toUpperCase()}</div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section style={{ maxWidth:1100, margin:"0 auto", padding:"100px 40px" }}>
        <AnimSection>
          <div style={{ fontSize:9, color:"#3B82F6", letterSpacing:4, marginBottom:12 }}>CAPABILITIES</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(28px,4vw,48px)", fontWeight:800, marginBottom:60, lineHeight:1.1 }}>
            Four AI modules.<br />One platform.
          </h2>
        </AnimSection>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          {FEATURES.map((f, i) => (
            <AnimSection key={i} delay={i * 0.1}>
              <div
                className="feat-pill"
                onClick={() => setActiveFeature(i)}
                style={{
                  border: `1px solid ${activeFeature === i ? f.color + "55" : "#0F2440"}`,
                  background: activeFeature === i ? f.color + "08" : "rgba(255,255,255,.01)",
                  borderRadius:8, padding:28, cursor:"pointer", transition:"all .3s",
                  borderLeft: activeFeature === i ? `3px solid ${f.color}` : `3px solid transparent`,
                }}
              >
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                  <span style={{ fontSize:24 }}>{f.icon}</span>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:700, color: activeFeature === i ? "#fff" : "#94A3B8" }}>{f.label}</span>
                </div>
                <p style={{ fontSize:13, color:"#475569", lineHeight:1.65, fontWeight:300 }}>{f.desc}</p>
                {activeFeature === i && (
                  <div style={{ marginTop:16, display:"flex", alignItems:"center", gap:6 }}>
                    <div style={{ width:6, height:6, borderRadius:"50%", background:f.color, animation:"pulse .8s infinite" }} />
                    <span style={{ fontSize:10, color:f.color, letterSpacing:2 }}>ACTIVE MODULE</span>
                  </div>
                )}
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* WHY AEGIS — COMPETITOR TABLE */}
      <section style={{ borderTop:"1px solid #0F2440", borderBottom:"1px solid #0F2440", background:"#070C14", padding:"80px 0" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px" }}>
          <AnimSection>
            <div style={{ fontSize:9, color:"#EF4444", letterSpacing:4, marginBottom:12 }}>THE GAP</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(26px,4vw,44px)", fontWeight:800, marginBottom:8, lineHeight:1.1 }}>
              Enterprise tools built for<br />enterprise budgets. Not yours.
            </h2>
            <p style={{ color:"#334155", fontSize:13, marginBottom:48, fontWeight:300 }}>Every major AI SOC player starts at $12,000/year. AEGIS-AI starts at $299/month.</p>
          </AnimSection>

          <AnimSection delay={0.1}>
            <div style={{ border:"1px solid #0F2440", borderRadius:8, overflow:"hidden" }}>
              {/* Header */}
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1.5fr 1fr 1fr 1fr 1fr", background:"rgba(255,255,255,.02)", padding:"12px 24px" }}>
                {["Vendor","Pricing","SMB-Ready","AI Triage","Playbooks","Affordable"].map(h => (
                  <div key={h} style={{ fontSize:9, color:"#334155", letterSpacing:2 }}>{h}</div>
                ))}
              </div>
              {COMPETITORS.map((c, i) => (
                <div key={i} className="comp-row" style={{
                  display:"grid", gridTemplateColumns:"2fr 1.5fr 1fr 1fr 1fr 1fr",
                  padding:"16px 24px", borderTop:"1px solid #0A1628",
                  background: c.us ? "rgba(59,130,246,.04)" : "transparent",
                  transition:"background .15s",
                }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontWeight: c.us ? 700 : 400, color: c.us ? "#3B82F6" : "#94A3B8", fontSize:14, display:"flex", alignItems:"center", gap:8 }}>
                    {c.name}
                    {c.us && <span style={{ background:"#1D4ED8", color:"#BFDBFE", fontSize:8, padding:"2px 6px", borderRadius:2, letterSpacing:1 }}>YOU</span>}
                  </div>
                  <div style={{ fontSize:13, color: c.us ? "#34D399" : "#F59E0B", fontFamily:"'DM Mono',monospace" }}>{c.price}</div>
                  {[c.smb, c.triage, c.books, c.afford].map((v, j) => (
                    <div key={j} style={{ fontSize:16 }}>{v ? "✅" : "❌"}</div>
                  ))}
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ maxWidth:1100, margin:"0 auto", padding:"100px 40px" }}>
        <AnimSection>
          <div style={{ fontSize:9, color:"#3B82F6", letterSpacing:4, marginBottom:12 }}>PRICING</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(28px,4vw,48px)", fontWeight:800, marginBottom:8, lineHeight:1.1 }}>
            No surprises. No sales calls.
          </h2>
          <p style={{ color:"#334155", fontSize:13, marginBottom:36, fontWeight:300 }}>Cancel anytime. Upgrade as you grow.</p>

          <div style={{ display:"inline-flex", background:"rgba(255,255,255,.03)", border:"1px solid #0F2440", borderRadius:4, padding:3, gap:3, marginBottom:56 }}>
            {["monthly","yearly"].map(b => (
              <button key={b} onClick={() => setBilling(b)} style={{
                background: billing === b ? "rgba(59,130,246,.2)" : "transparent",
                border: billing === b ? "1px solid rgba(59,130,246,.3)" : "1px solid transparent",
                color: billing === b ? "#60A5FA" : "#475569",
                padding:"8px 20px", borderRadius:3, cursor:"pointer",
                fontFamily:"'DM Mono',monospace", fontSize:11, letterSpacing:1,
              }}>
                {b.charAt(0).toUpperCase() + b.slice(1)}
                {b === "yearly" && <span style={{ color:"#34D399", fontSize:9, marginLeft:6 }}>-20%</span>}
              </button>
            ))}
          </div>
        </AnimSection>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, alignItems:"start" }}>
          {PLANS.map((p, i) => (
            <AnimSection key={i} delay={i * 0.1}>
              <div className="plan-card" style={{
                border: p.popular ? `1px solid ${p.color}44` : "1px solid #0F2440",
                background: p.popular ? `${p.color}06` : "rgba(255,255,255,.01)",
                borderRadius:8, padding:32, position:"relative",
                boxShadow: p.popular ? `0 0 60px ${p.color}18` : "none",
                marginTop: p.popular ? -10 : 0,
              }}>
                {p.popular && (
                  <div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)", background:p.color, padding:"4px 14px", borderRadius:2, fontSize:9, color:"#fff", letterSpacing:2, whiteSpace:"nowrap" }}>MOST POPULAR</div>
                )}
                <div style={{ width:8, height:8, borderRadius:"50%", background:p.color, marginBottom:14 }} />
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:700, marginBottom:4, color:"#fff" }}>{p.name}</div>
                <div style={{ fontSize:11, color:"#334155", marginBottom:24, fontWeight:300 }}>{p.tag}</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:6 }}>
                  <span style={{ fontFamily:"'Syne',sans-serif", fontSize:48, fontWeight:800, color:"#fff", lineHeight:1 }}>
                    ${billing === "monthly" ? p.price : p.yearPrice}
                  </span>
                  <span style={{ color:"#334155", fontSize:12 }}>/mo</span>
                </div>
                {billing === "yearly" && <div style={{ fontSize:11, color:"#34D399", marginBottom:24 }}>Save ${(p.price - p.yearPrice) * 12}/year</div>}
                <div style={{ marginBottom:24, marginTop: billing === "monthly" ? 24 : 0 }} />
                <button className="cta-btn" style={{
                  width:"100%", padding:"13px 0", borderRadius:4, marginBottom:28,
                  background: p.popular ? `linear-gradient(135deg, ${p.color}, #1D4ED8)` : "transparent",
                  border: p.popular ? "none" : `1px solid ${p.color}44`,
                  color: p.popular ? "#fff" : p.color,
                }}>
                  Start Free Trial →
                </button>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:10 }}>
                    <span style={{ color:"#34D399", fontSize:11, marginTop:2 }}>✓</span>
                    <span style={{ fontSize:12, color:"#475569", fontWeight:300, lineHeight:1.4 }}>{f}</span>
                  </div>
                ))}
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ borderTop:"1px solid #0F2440", background:"#070C14", padding:"80px 0" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px" }}>
          <AnimSection>
            <div style={{ fontSize:9, color:"#10B981", letterSpacing:4, marginBottom:12 }}>SOCIAL PROOF</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(26px,4vw,42px)", fontWeight:800, marginBottom:48, lineHeight:1.1 }}>
              Teams that switched.
            </h2>
          </AnimSection>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {TESTIMONIALS.map((t, i) => (
              <AnimSection key={i} delay={i * 0.1}>
                <div style={{ border:"1px solid #0F2440", background:"rgba(255,255,255,.01)", borderRadius:8, padding:28 }}>
                  <div style={{ color:"#F59E0B", fontSize:14, marginBottom:16, letterSpacing:2 }}>{"★".repeat(t.stars)}</div>
                  <p style={{ fontSize:13, color:"#64748B", lineHeight:1.7, fontWeight:300, marginBottom:20 }}>"{t.text}"</p>
                  <div>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:13, fontWeight:700, color:"#E8EDF5" }}>{t.name}</div>
                    <div style={{ fontSize:11, color:"#334155", marginTop:3 }}>{t.role}</div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ maxWidth:1100, margin:"0 auto", padding:"100px 40px", textAlign:"center", position:"relative" }}>
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:600, height:300, borderRadius:"50%", background:"radial-gradient(circle, rgba(59,130,246,.08) 0%, transparent 70%)", pointerEvents:"none" }} />
        <AnimSection>
          <div style={{ fontSize:9, color:"#3B82F6", letterSpacing:4, marginBottom:16 }}>GET STARTED</div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(32px,5vw,64px)", fontWeight:800, lineHeight:1.05, marginBottom:20 }}>
            Your attackers are using AI.<br />
            <span style={{ background:"linear-gradient(90deg,#3B82F6,#06B6D4)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              So should your defense.
            </span>
          </h2>
          <p style={{ color:"#334155", fontSize:14, marginBottom:40, fontWeight:300 }}>
            Join 500+ SMBs who replaced expensive SOC contracts with AEGIS-AI.
          </p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="cta-btn" style={{ padding:"16px 36px", borderRadius:4, fontSize:13 }}>
              START FREE — NO CARD NEEDED →
            </button>
            <button className="ghost-btn" style={{ padding:"16px 36px", borderRadius:4, fontSize:13 }}>
              BOOK A DEMO
            </button>
          </div>
          <p style={{ fontSize:11, color:"#1E3A5F", marginTop:20, letterSpacing:1 }}>
            5 free triages daily · Setup in 30 min · Cancel anytime
          </p>
        </AnimSection>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop:"1px solid #0A1628", padding:"32px 40px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span>🛡</span>
          <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:15, color:"#fff" }}>AEGIS-AI</span>
          <span style={{ fontSize:11, color:"#1E3A5F", marginLeft:16 }}>©️ 2026 · AI-Powered Security for Every Business</span>
        </div>
        <div style={{ display:"flex", gap:24 }}>
          {["Privacy","Terms","Security","Docs"].map(l => (
            <a key={l} href="#" className="nav-link" style={{ fontSize:11 }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}