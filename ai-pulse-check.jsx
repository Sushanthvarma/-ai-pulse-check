import { useState, useCallback, useEffect } from "react";

// ─── DYNAMIC QUESTION ENGINE ───
const buildQuestions = (answers) => {
  const qs = [];

  // ══════ SECTION 1: PROFILE ══════
  qs.push({
    id: "name", section: "Your Profile", sn: 1, st: 6, icon: "01",
    type: "text", q: "What should we call you?", sub: "First name is fine", placeholder: "e.g. Sushanth",
  });
  qs.push({
    id: "role", section: "Your Profile", sn: 1, st: 6, icon: "02",
    type: "single", q: "Which best describes your current role?", sub: "Pick the closest match",
    opts: [
      "Software Engineer / Developer", "Data / Analytics / BI Professional",
      "Product / Project Manager", "Business Analyst / Operations",
      "Designer / Creative Professional", "Leadership / Senior Management",
      "Student / Early Career", "Other",
    ],
  });
  qs.push({
    id: "industry", section: "Your Profile", sn: 1, st: 6, icon: "03",
    type: "single", q: "Your industry?", sub: "Helps benchmark against the right peer group",
    opts: [
      "Banking & Financial Services", "IT Services / Consulting / SaaS",
      "Healthcare / Pharma", "E-commerce / Retail", "Manufacturing / Engineering",
      "Education / EdTech", "Government / Public Sector", "Media / Entertainment", "Other",
    ],
  });
  qs.push({
    id: "experience", section: "Your Profile", sn: 1, st: 6, icon: "04",
    type: "single", q: "Years of professional experience?",
    opts: ["0–2 years", "3–5 years", "6–10 years", "11–15 years", "16+ years"],
  });

  // ══════ SECTION 2: AI AWARENESS ══════
  qs.push({
    id: "ai_stage", section: "AI Awareness", sn: 2, st: 6, icon: "05",
    type: "single", q: "Where are you on your AI journey?", sub: "Be honest — this shapes your entire report",
    opts: [
      { label: "Haven't started", desc: "I know AI exists but haven't really used any tools" },
      { label: "Just exploring", desc: "Tried a few tools casually, nothing regular" },
      { label: "Regular user", desc: "I use AI tools multiple times a week for real work" },
      { label: "Power user", desc: "AI is embedded in my daily workflow — I can't work without it" },
      { label: "Building with AI", desc: "I use APIs, build automations, or create AI-powered tools" },
    ],
  });

  if (answers.ai_stage && answers.ai_stage !== "Haven't started") {
    qs.push({
      id: "tools_used", section: "AI Awareness", sn: 2, st: 6, icon: "06",
      type: "multi", q: "Which AI tools have you actually used?", sub: "Select ALL you've tried — even once",
      opts: [
        "ChatGPT", "Claude", "Google Gemini", "Microsoft Copilot (365)",
        "GitHub Copilot", "Perplexity", "Midjourney / DALL-E / image gen",
        "Cursor / Windsurf / AI code editors", "NotebookLM",
        "Jasper / Copy.ai / writing tools", "Custom GPTs / AI agents", "Runway / AI video tools",
      ],
    });
    qs.push({
      id: "primary_tool", section: "AI Awareness", sn: 2, st: 6, icon: "07",
      type: "single", q: "Your go-to AI tool right now?", sub: "The one you open first",
      opts: ["ChatGPT", "Claude", "Google Gemini", "Microsoft Copilot", "GitHub Copilot", "Perplexity", "Other"],
    });
  } else if (answers.ai_stage === "Haven't started") {
    qs.push({
      id: "awareness_source", section: "AI Awareness", sn: 2, st: 6, icon: "06",
      type: "multi", q: "How have you heard about AI tools?", sub: "Select all that apply",
      opts: ["Colleagues talking about it", "LinkedIn / social media", "News articles", "Company training", "Friends / family", "Haven't really heard much"],
    });
  }

  // ══════ SECTION 3: USAGE PATTERNS ══════
  const isNon = answers.ai_stage === "Haven't started";

  if (!isNon) {
    qs.push({
      id: "frequency", section: "Usage Patterns", sn: 3, st: 6, icon: "08",
      type: "single", q: "How often do you reach for AI?",
      opts: [
        { label: "Few times a month", desc: "When I remember or get stuck" },
        { label: "Few times a week", desc: "It's becoming a habit" },
        { label: "Daily", desc: "Part of my routine" },
        { label: "Multiple times daily", desc: "It's always open" },
      ],
    });
    qs.push({
      id: "time_spent", section: "Usage Patterns", sn: 3, st: 6, icon: "09",
      type: "single", q: "Time spent with AI on a typical day?",
      opts: ["Under 15 min", "15–30 min", "30 min – 1 hour", "1–3 hours", "3+ hours"],
    });
    qs.push({
      id: "use_cases", section: "Usage Patterns", sn: 3, st: 6, icon: "10",
      type: "multi", q: "What do you use AI for?", sub: "Select everything that applies",
      opts: (() => {
        const base = ["Writing / editing / emails", "Research / learning", "Brainstorming / ideation", "Presentations / docs", "Decision support"];
        const r = answers.role || "";
        if (r.includes("Engineer") || r.includes("Developer"))
          return [...base, "Coding / debugging", "Code review", "Architecture design", "DevOps automation"];
        if (r.includes("Data") || r.includes("Analytics"))
          return [...base, "Data analysis / SQL", "Dashboard / BI creation", "Data cleaning / ETL", "Statistical modelling"];
        if (r.includes("Designer"))
          return [...base, "UI/UX design", "Image generation", "Prototyping", "Brand content"];
        if (r.includes("Leadership"))
          return [...base, "Strategic planning", "Team productivity", "Report generation", "Stakeholder comms"];
        return [...base, "Coding / debugging", "Data analysis", "Creative content", "Task automation"];
      })(),
    });
    qs.push({
      id: "context", section: "Usage Patterns", sn: 3, st: 6, icon: "11",
      type: "single", q: "Work vs personal usage?",
      opts: ["Mostly personal", "60/40 personal-work", "Equal mix", "60/40 work-personal", "Mostly work"],
    });
  } else {
    qs.push({
      id: "interest_areas", section: "Getting Started", sn: 3, st: 6, icon: "08",
      type: "multi", q: "What would you want AI to help with?", sub: "Think about daily pain points",
      opts: ["Writing emails faster", "Researching topics", "Analysing data", "Creating presentations", "Learning new skills", "Automating tasks", "Brainstorming", "Not sure yet"],
    });
  }

  // ══════ SECTION 4: DEPTH ══════
  const isAdv = ["Regular user", "Power user", "Building with AI"].includes(answers.ai_stage);
  if (isAdv) {
    qs.push({
      id: "prompting", section: "Depth & Skill", sn: 4, st: 6, icon: "12",
      type: "single", q: "How sophisticated is your prompting?",
      opts: [
        { label: "Basic", desc: "I type questions and take what I get" },
        { label: "Intermediate", desc: "Context, examples, structured prompts" },
        { label: "Advanced", desc: "System prompts, chaining, templates, role-setting" },
        { label: "Expert", desc: "Multi-step workflows, agentic patterns, API orchestration" },
      ],
    });
    qs.push({
      id: "advanced_usage", section: "Depth & Skill", sn: 4, st: 6, icon: "13",
      type: "multi", q: "Which advanced capabilities have you used?", sub: "Select all — no judgement",
      opts: answers.ai_stage === "Building with AI"
        ? ["Custom instructions / memory", "AI content in production", "API integration", "RAG / knowledge bases", "AI agents / automation", "Fine-tuning models", "MCP / tool-use", "AI in pipelines", "Prompt engineering for teams"]
        : ["Custom instructions / memory", "AI content in production", "API calls to AI", "AI agents / automation", "RAG / document Q&A", "None of these yet"],
    });
    qs.push({
      id: "investment", section: "Depth & Skill", sn: 4, st: 6, icon: "14",
      type: "single", q: "Your AI investment?", sub: "Paid tools signal commitment level",
      opts: ["Free tiers only", "One paid sub ($20-30/mo)", "Multiple paid ($50+/mo)", "Company provides tools", "Company + personal subs"],
    });
  }

  // ══════ SECTION 5: IMPACT ══════
  if (!isNon) {
    qs.push({
      id: "productivity", section: "Impact", sn: 5, st: 6, icon: "15",
      type: "single", q: "How much has AI boosted your output?",
      opts: [
        { label: "Minimal (~10%)", desc: "Nice but not game-changing" },
        { label: "Noticeable (~20-30%)", desc: "Definitely helps" },
        { label: "Significant (~40-50%)", desc: "Major difference" },
        { label: "Transformative (60%+)", desc: "Can't imagine going back" },
      ],
    });
    qs.push({
      id: "replaced", section: "Impact", sn: 5, st: 6, icon: "16",
      type: "single", q: "Fully replaced any workflow with AI?",
      opts: ["No — AI just assists", "Yes — 1-2 tasks are AI-first", "Yes — several workflows redesigned", "Yes — entire process is AI-native"],
    });
  }

  // ══════ SECTION 6: BARRIERS & GOALS ══════
  qs.push({
    id: "barriers", section: "Barriers & Goals", sn: 6, st: 6, icon: "17",
    type: "multi", q: "What holds you back from using AI more?", sub: "Be honest — select all that apply",
    opts: ["Don't know where to start", "Company policy / restrictions", "Data privacy concerns", "Output quality issues", "Too expensive", "No time to learn", "Work doesn't suit AI", "Already maxing out usage"],
  });
  qs.push({
    id: "learning", section: "Barriers & Goals", sn: 6, st: 6, icon: "18",
    type: "multi", q: "How do you keep up with AI?",
    opts: ["I don't actively follow", "LinkedIn / Twitter", "YouTube", "Newsletters / blogs", "Podcasts", "Colleagues", "Hands-on experimentation", "Courses / certifications"],
  });
  qs.push({
    id: "goal", section: "Barriers & Goals", sn: 6, st: 6, icon: "19",
    type: "single", q: "Your AI goal for the next 6 months?", sub: "What would make you feel you've levelled up?",
    opts: [
      "Understand the basics and start using AI", "Build a daily AI habit",
      "Master advanced prompting and workflows", "Build AI-powered tools",
      "Become the AI champion in my team", "Launch an AI product / project",
    ],
  });

  return qs;
};

// ─── THEME ───
const T = {
  bg: "#09090b", sf: "#111113", card: "#18181b", bdr: "#27272a",
  acc: "#7c3aed", accS: "rgba(124,58,237,0.12)", accG: "rgba(124,58,237,0.25)", accL: "#a78bfa",
  tx: "#fafafa", tx2: "#a1a1aa", txD: "#52525b", em: "#34d399",
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Outfit',sans-serif;background:${T.bg};color:${T.tx};min-height:100vh;-webkit-font-smoothing:antialiased}
.sr{font-family:'Instrument Serif',serif}
.mn{font-family:'JetBrains Mono',monospace}
::selection{background:${T.acc};color:#fff}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${T.bdr};border-radius:2px}
@keyframes u{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes sp{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:0.3;transform:translateX(-50%) scale(1)}50%{opacity:0.6;transform:translateX(-50%) scale(1.15)}}
`;

const grad = `linear-gradient(135deg, ${T.acc}, #9333ea)`;

// ─── BRANDING ───
const BRAND = {
  name: "Sushanth Varma",
  linkedin: "https://www.linkedin.com/in/sushanthvarmasl",
  tagline: "AI Pulse Check",
};

// ─── COMPONENTS ───

function Intro({ onStart, onHeaderTap, respCount }) {
  return (
    <div style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:24,position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:"-30%",right:"-10%",width:500,height:500,borderRadius:"50%",background:`radial-gradient(circle,${T.accG} 0%,transparent 60%)`,pointerEvents:"none",filter:"blur(60px)" }}/>
      <div style={{ position:"absolute",bottom:"-20%",left:"-10%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(52,211,153,0.08) 0%,transparent 60%)",pointerEvents:"none",filter:"blur(60px)" }}/>
      <div style={{ position:"relative",zIndex:1,maxWidth:520,width:"100%",animation:"u 0.7s ease" }}>
        <div onClick={onHeaderTap} style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"6px 14px",background:T.accS,border:`1px solid ${T.acc}30`,borderRadius:100,marginBottom:28,cursor:"pointer",userSelect:"none" }}>
          <div style={{ width:6,height:6,borderRadius:"50%",background:T.em,boxShadow:`0 0 8px ${T.em}` }}/>
          <span className="mn" style={{ fontSize:11,color:T.accL,letterSpacing:1.5,textTransform:"uppercase" }}>Live Benchmarking</span>
          {respCount > 0 && <span className="mn" style={{ fontSize:10,color:T.em,marginLeft:4 }}>• {respCount} taken</span>}
        </div>
        <h1 className="sr" style={{ fontSize:"clamp(42px,8vw,64px)",lineHeight:1.05,fontWeight:400,marginBottom:20,fontStyle:"italic" }}>
          AI Pulse<br/><span style={{ color:T.accL,fontStyle:"normal" }}>Check</span>
        </h1>
        <p style={{ fontSize:17,color:T.tx2,lineHeight:1.7,marginBottom:36,maxWidth:420 }}>
          A dynamic assessment that adapts to your answers, benchmarks you against <span style={{ color:T.em }}>live industry data</span>, and delivers a personalised AI maturity report.
        </p>
        <div style={{ display:"flex",gap:24,marginBottom:36,flexWrap:"wrap" }}>
          {[{n:"3 min",l:"to complete"},{n:"Dynamic",l:"question flow"},{n:"Real-time",l:"benchmarks"}].map(i=>(
            <div key={i.n} style={{ display:"flex",flexDirection:"column" }}>
              <span style={{ fontSize:22,fontWeight:600 }}>{i.n}</span>
              <span style={{ fontSize:12,color:T.txD,letterSpacing:0.5 }}>{i.l}</span>
            </div>
          ))}
        </div>
        <button onClick={onStart} style={{ padding:"16px 40px",background:grad,border:"none",borderRadius:12,color:"#fff",fontSize:16,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif",boxShadow:`0 8px 30px ${T.accG}`,transition:"all 0.25s",display:"inline-flex",alignItems:"center",gap:10 }}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 14px 40px ${T.accG}`}}
          onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow=`0 8px 30px ${T.accG}`}}
        >Begin Assessment <span style={{fontSize:18}}>→</span></button>
        <p style={{ marginTop:20,fontSize:13,color:T.txD }}>No data stored. Results generated in real-time.</p>
        {/* Creator branding */}
        <div style={{ marginTop:32,paddingTop:20,borderTop:`1px solid ${T.bdr}` }}>
          <p style={{ fontSize:12,color:T.txD,marginBottom:6 }}>Created by</p>
          <a href={BRAND.linkedin} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:8,textDecoration:"none",padding:"8px 16px",background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:10,transition:"all 0.2s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.acc;e.currentTarget.style.background=T.accS}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.bdr;e.currentTarget.style.background=T.sf}}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={T.accL}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <span style={{ fontSize:14,fontWeight:600,color:T.tx }}>{BRAND.name}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function Q({ q, ans, onAns, onNext, onBack, ok, first, last, total, idx, onHeaderTap }) {
  const opts = q.opts || [];
  return (
    <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",maxWidth:600,margin:"0 auto",padding:"20px 16px" }}>
      {/* Top bar */}
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8,padding:"0 4px" }}>
        <span className="mn" onClick={onHeaderTap} style={{ fontSize:11,color:T.txD,letterSpacing:1,cursor:"pointer",userSelect:"none" }}>AI PULSE CHECK</span>
        <span className="mn" style={{ fontSize:11,color:T.tx2 }}>{idx+1} / {total}</span>
      </div>
      {/* Progress */}
      <div style={{ height:2,background:T.bdr,borderRadius:1,marginBottom:6,overflow:"hidden" }}>
        <div style={{ height:"100%",width:`${((idx+1)/total)*100}%`,background:`linear-gradient(90deg,${T.acc},${T.accL})`,transition:"width 0.5s cubic-bezier(0.4,0,0.2,1)" }}/>
      </div>
      {/* Section */}
      <div style={{ display:"flex",alignItems:"center",gap:8,marginTop:16,marginBottom:4,padding:"0 4px" }}>
        <span className="mn" style={{ fontSize:10,color:T.acc,letterSpacing:1.5 }}>SECTION {q.sn}/{q.st}</span>
        <span style={{ fontSize:10,color:T.txD }}>•</span>
        <span className="mn" style={{ fontSize:10,color:T.txD,letterSpacing:1 }}>{q.section.toUpperCase()}</span>
      </div>

      {/* Body */}
      <div key={q.id} style={{ flex:1,animation:"u 0.35s ease",paddingTop:12 }}>
        <div className="mn" style={{ fontSize:11,color:T.txD,marginBottom:8 }}>{q.icon}</div>
        <h2 style={{ fontSize:24,fontWeight:600,lineHeight:1.3,marginBottom:q.sub?8:24 }}>{q.q}</h2>
        {q.sub && <p style={{ fontSize:14,color:T.txD,marginBottom:24,lineHeight:1.5 }}>{q.sub}</p>}

        {q.type==="text" && (
          <input type="text" value={ans||""} onChange={e=>onAns(e.target.value)} placeholder={q.placeholder||""} autoFocus
            onKeyDown={e=>e.key==="Enter"&&ok&&onNext()}
            style={{ width:"100%",padding:"16px 20px",background:T.sf,border:`1.5px solid ${T.bdr}`,borderRadius:12,color:T.tx,fontSize:20,fontFamily:"'Outfit',sans-serif",outline:"none",transition:"border-color 0.2s" }}
            onFocus={e=>e.target.style.borderColor=T.acc} onBlur={e=>e.target.style.borderColor=T.bdr}/>
        )}

        {q.type==="single" && (
          <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
            {opts.map((o,i)=>{
              const lb=typeof o==="string"?o:o.label, ds=typeof o==="object"?o.desc:null, sel=ans===lb;
              return (
                <button key={lb} onClick={()=>onAns(lb)} style={{
                  width:"100%",textAlign:"left",padding:ds?"14px 16px":"12px 16px",
                  background:sel?T.accS:T.sf,border:`1.5px solid ${sel?T.acc:T.bdr}`,
                  borderRadius:12,cursor:"pointer",transition:"all 0.2s",fontFamily:"'Outfit',sans-serif",
                  animation:`u 0.3s ease ${i*0.03}s both`,boxShadow:sel?`0 0 0 1px ${T.acc}40`:"none",
                }}
                  onMouseEnter={e=>{if(!sel)e.currentTarget.style.borderColor=T.txD}}
                  onMouseLeave={e=>{if(!sel)e.currentTarget.style.borderColor=T.bdr}}
                >
                  <div style={{ display:"flex",alignItems:"flex-start",gap:12 }}>
                    <div style={{ width:20,height:20,borderRadius:"50%",flexShrink:0,marginTop:2,border:`2px solid ${sel?T.acc:T.txD}`,background:sel?T.acc:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s" }}>
                      {sel && <div style={{ width:6,height:6,borderRadius:"50%",background:"#fff" }}/>}
                    </div>
                    <div>
                      <div style={{ fontSize:15,color:sel?T.tx:T.tx2,fontWeight:sel?500:400 }}>{lb}</div>
                      {ds && <div style={{ fontSize:13,color:T.txD,marginTop:2,lineHeight:1.4 }}>{ds}</div>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {q.type==="multi" && (
          <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
            {opts.map((o,i)=>{
              const lb=typeof o==="string"?o:o.label;
              const sel=(ans||[]).includes(lb);
              return (
                <button key={lb}
                  onClick={()=>{const c=ans||[];onAns(sel?c.filter(x=>x!==lb):[...c,lb])}}
                  style={{
                    width:"100%",textAlign:"left",padding:"12px 16px",
                    background:sel?T.accS:T.sf,border:`1.5px solid ${sel?T.acc:T.bdr}`,
                    borderRadius:12,cursor:"pointer",transition:"all 0.2s",fontFamily:"'Outfit',sans-serif",
                    animation:`u 0.3s ease ${i*0.03}s both`,boxShadow:sel?`0 0 0 1px ${T.acc}40`:"none",
                  }}
                  onMouseEnter={e=>{if(!sel)e.currentTarget.style.borderColor=T.txD}}
                  onMouseLeave={e=>{if(!sel)e.currentTarget.style.borderColor=T.bdr}}
                >
                  <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                    <div style={{
                      width:20,height:20,borderRadius:6,flexShrink:0,
                      border:`2px solid ${sel?T.acc:T.txD}`,background:sel?T.acc:"transparent",
                      display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s",
                      fontSize:12,color:"#fff",fontWeight:700,
                    }}>{sel&&"✓"}</div>
                    <span style={{ fontSize:15,color:sel?T.tx:T.tx2 }}>{lb}</span>
                  </div>
                </button>
              );
            })}
            <div className="mn" style={{ fontSize:11,color:T.txD,marginTop:4,paddingLeft:4 }}>{(ans||[]).length} selected</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <div style={{ display:"flex",gap:10,paddingBottom:24,paddingTop:16 }}>
        {!first && <button onClick={onBack} style={{ padding:"12px 20px",background:"transparent",border:`1px solid ${T.bdr}`,borderRadius:10,color:T.tx2,fontSize:14,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>← Back</button>}
        <button onClick={onNext} disabled={!ok} style={{
          flex:1,padding:"14px 20px",background:ok?grad:T.sf,border:ok?"none":`1px solid ${T.bdr}`,
          borderRadius:10,color:ok?"#fff":T.txD,fontSize:15,fontWeight:600,
          cursor:ok?"pointer":"not-allowed",fontFamily:"'Outfit',sans-serif",
          transition:"all 0.3s",boxShadow:ok?`0 4px 16px ${T.accG}`:"none",
        }}>{last?"Generate My Report →":"Continue →"}</button>
      </div>
    </div>
  );
}

function Loading({ name, stage=0 }) {
  const [factIdx, setFactIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [dotCount, setDotCount] = useState(0);

  const facts = [
    { icon:"💰", cat:"SALARY INTEL", text:"AI-skilled professionals in India earn ₹6-12 lakh more per year than peers in the same role without AI skills. At senior levels (VP+), the gap crosses ₹20 lakh." },
    { icon:"💡", cat:"TRY THIS TONIGHT", text:"Paste any confusing document into Claude and say 'explain like I'm 5, then like I'm an expert.' You'll get both versions in 30 seconds. Works for legal contracts, medical reports, anything." },
    { icon:"🎬", cat:"TRUE STORY", text:"A Bangalore PM used AI to automate his weekly status reports, sprint planning docs, and stakeholder updates. Saved 8 hours a week. Got promoted within 6 months — not because of AI, but because he finally had time to think strategically." },
    { icon:"💰", cat:"HIKE SEASON TIP", text:"Before your appraisal, ask Claude to analyse 20 job postings for your role in your city. It'll extract salary ranges, common skills, and gaps in seconds. Walk in with market data. Managers can't argue with numbers." },
    { icon:"🤯", cat:"MIND-BLOWER", text:"A 26-year-old used AI to write, illustrate, and publish a children's book in one weekend. It hit Amazon's top 100 in its category. Total cost: ₹0. Just free-tier AI tools and a creative idea." },
    { icon:"💡", cat:"POWER MOVE", text:"After writing any important email or proposal, paste it into AI and say 'poke holes in this — what would a skeptic say?' It's like having a brutally honest advisor on speed dial, for free." },
    { icon:"💰", cat:"FREELANCER MATH", text:"On Upwork, AI-skilled freelancers charge ₹6,000-12,000/hr. Regular copywriters? ₹1,500-3,000/hr. 'Prompt engineers' are billing ₹8,000-15,000/hr. Same platform, different income bracket." },
    { icon:"🎮", cat:"THIS IS WILD", text:"A non-developer described a multiplayer trivia game to Claude in plain English — scoring, animations, leaderboard, the works. Had a fully working app in 30 minutes. Zero lines of code written by hand." },
    { icon:"💰", cat:"SWITCHING JOBS?", text:"Professionals who list AI skills on their resume see ₹3-5 lakh higher offers on average when switching. Pro tip: update your LinkedIn with AI projects BEFORE you start interviewing — recruiters filter for it." },
    { icon:"🔮", cat:"THE FUTURE IS HERE", text:"AI agents are coming — not chatbots, but autonomous software that browses the web, fills forms, books meetings, and completes multi-step tasks while you sleep. Every tech giant is racing to ship them in 2026." },
    { icon:"💡", cat:"5-MIN HACK", text:"Feed Claude 3-4 emails you've written, then say 'draft new emails in my voice.' People won't know the difference. Your Monday morning email backlog? Cleared in 10 minutes." },
    { icon:"💰", cat:"CITY WATCH", text:"Hyderabad AI roles pay ₹18-35 LPA for mid-level, ₹45-80 LPA for senior. Bangalore leads at ₹22-40 LPA mid / ₹50-90 LPA senior. Even Pune and Chennai are catching up fast with ₹16-30 LPA ranges." },
    { icon:"🤯", cat:"DID YOU KNOW", text:"AI discovered a new class of antibiotics that kills drug-resistant superbugs — something human researchers tried to crack for 60 years. The AI found it in 2 hours of compute time." },
    { icon:"💰", cat:"THE REAL GAP", text:"In BFSI, an AI-fluent VP earns ₹45-70 LPA vs ₹28-42 LPA without AI skills. And it's not about coding — it's about using AI for faster decisions, better analysis, and smarter strategy." },
    { icon:"💡", cat:"SCREENSHOT TRICK", text:"Take a screenshot of ANY website or app design you like. Upload it to Claude and say 'recreate this.' You'll get working code in seconds. Designers are prototyping 10x faster with this." },
    { icon:"💰", cat:"2026 TREND", text:"Job postings requiring 'AI' or 'GenAI' skills grew 450% in India since 2023. But here's the twist — it's not just tech roles. Companies want AI-fluent marketers, analysts, HR leads, and finance managers." },
  ];

  const stages = [
    { label:"Searching real-time AI data", icon:"🔍", done: stage>=1 },
    { label:"Analysing your industry benchmarks", icon:"📊", done: stage>=2 },
    { label:"Comparing against peer profiles", icon:"👥", done: stage>=3 },
    { label:"Building your personalised report", icon:"✨", done: stage>=4 },
  ];

  useEffect(() => {
    const factTimer = setInterval(() => setFactIdx(i => (i+1) % facts.length), 7000);
    const elTimer = setInterval(() => setElapsed(e => e+1), 1000);
    const dotTimer = setInterval(() => setDotCount(d => (d+1) % 4), 500);
    return () => { clearInterval(factTimer); clearInterval(elTimer); clearInterval(dotTimer); };
  }, []);

  const fact = facts[factIdx];

  return (
    <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px 20px",animation:"fi 0.4s ease",position:"relative",overflow:"hidden" }}>
      {/* Background pulse */}
      <div style={{ position:"absolute",top:"20%",left:"50%",transform:"translateX(-50%)",width:300,height:300,borderRadius:"50%",background:`radial-gradient(circle,${T.accG},transparent)`,filter:"blur(80px)",animation:"pulse 3s ease-in-out infinite",pointerEvents:"none" }}/>

      <div style={{ position:"relative",zIndex:1,maxWidth:440,width:"100%",textAlign:"center" }}>
        {/* Spinner */}
        <div style={{ width:64,height:64,margin:"0 auto 24px",position:"relative" }}>
          <div style={{ width:64,height:64,border:`3px solid ${T.bdr}`,borderTopColor:T.acc,borderRightColor:T.accL,borderRadius:"50%",animation:"sp 1s linear infinite" }}/>
          <div style={{ position:"absolute",inset:8,border:`2px solid ${T.bdr}`,borderBottomColor:T.em,borderRadius:"50%",animation:"sp 1.5s linear infinite reverse" }}/>
        </div>

        <h2 style={{ fontSize:20,fontWeight:600,marginBottom:4 }}>
          Generating your report{name?`, ${name}`:""}{"...".slice(0,dotCount+1)}
        </h2>
        <p className="mn" style={{ fontSize:12,color:T.txD,marginBottom:28 }}>{elapsed}s elapsed</p>

        {/* Progress stages */}
        <div style={{ textAlign:"left",marginBottom:32,padding:"0 8px" }}>
          {stages.map((s,i) => {
            const active = i === Math.min(stage, stages.length-1);
            return (
              <div key={i} style={{ display:"flex",alignItems:"center",gap:12,marginBottom:12,animation:`fi 0.4s ease ${i*0.15}s both` }}>
                <div style={{
                  width:28,height:28,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0,
                  background: s.done ? `${T.em}15` : active ? `${T.acc}15` : T.sf,
                  border: `1.5px solid ${s.done ? T.em : active ? T.acc : T.bdr}`,
                  transition:"all 0.3s ease",
                }}>
                  {s.done ? <span style={{color:T.em,fontSize:13}}>✓</span> : <span>{s.icon}</span>}
                </div>
                <span style={{
                  fontSize:13,
                  color: s.done ? T.em : active ? T.tx : T.txD,
                  fontWeight: active ? 500 : 400,
                  transition:"all 0.3s ease",
                }}>{s.label}{active && !s.done ? "..." : ""}</span>
              </div>
            );
          })}
        </div>

        {/* Engaging content card */}
        <div key={factIdx} style={{
          background:`linear-gradient(145deg,${T.card},${T.sf})`,
          border:`1px solid ${T.bdr}`,borderRadius:16,padding:"20px 22px",
          animation:"u 0.5s ease",textAlign:"left",
        }}>
          <div style={{
            display:"inline-block",padding:"3px 10px",borderRadius:6,fontSize:10,fontWeight:600,
            letterSpacing:0.5,marginBottom:10,
            background: fact.cat.includes("MIND")||fact.cat.includes("WILD")?"rgba(251,113,133,0.12)":fact.cat.includes("TRY")||fact.cat.includes("SECRET")||fact.cat.includes("POWER")?"rgba(52,211,153,0.12)":fact.cat.includes("TRUE")||fact.cat.includes("REAL")||fact.cat.includes("HAPPENED")?"rgba(251,191,36,0.12)":"rgba(168,85,247,0.12)",
            color: fact.cat.includes("MIND")||fact.cat.includes("WILD")?"#fb7185":fact.cat.includes("TRY")||fact.cat.includes("SECRET")||fact.cat.includes("POWER")?T.em:fact.cat.includes("TRUE")||fact.cat.includes("REAL")||fact.cat.includes("HAPPENED")?"#fbbf24":"#c084fc",
          }}>{fact.icon} {fact.cat}</div>
          <p style={{ fontSize:14,color:T.tx2,lineHeight:1.65 }}>{fact.text}</p>
        </div>

        {/* Card dots */}
        <div style={{ display:"flex",gap:4,justifyContent:"center",marginTop:12 }}>
          {Array.from({length:6}).map((_,i) => (
            <div key={i} style={{ width:factIdx%6===i?16:4,height:4,borderRadius:2,background:factIdx%6===i?T.acc:T.bdr,transition:"all 0.3s ease" }}/>
          ))}
        </div>

        {elapsed > 45 && (
          <p style={{ marginTop:16,fontSize:12,color:T.txD,animation:"fi 0.5s ease" }}>
            Taking longer than usual — hang tight, the AI is doing deep research...
          </p>
        )}
      </div>
      {/* Corner branding */}
      <a href={BRAND.linkedin} target="_blank" rel="noopener noreferrer" style={{ position:"absolute",bottom:16,right:16,display:"flex",alignItems:"center",gap:6,textDecoration:"none",opacity:0.5,transition:"opacity 0.2s" }}
        onMouseEnter={e=>e.currentTarget.style.opacity=1} onMouseLeave={e=>e.currentTarget.style.opacity=0.5}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill={T.txD}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        <span style={{ fontSize:10,color:T.txD }}>{BRAND.name}</span>
      </a>
    </div>
  );
}

function Err({ msg, onRetry }) {
  return (
    <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,textAlign:"center" }}>
      <div style={{ fontSize:40,marginBottom:16 }}>⚠</div>
      <h2 style={{ fontSize:20,fontWeight:600,marginBottom:8 }}>Report Generation Failed</h2>
      <p style={{ color:T.tx2,maxWidth:400,lineHeight:1.6,marginBottom:6,fontSize:14 }}>{msg}</p>
      <p style={{ color:T.txD,fontSize:13,maxWidth:380,marginBottom:24 }}>Your answers are saved — just retry.</p>
      <button onClick={onRetry} style={{ padding:"12px 28px",background:grad,border:"none",borderRadius:10,color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>Retry →</button>
    </div>
  );
}

// ─── SECTION LOADING — ENGAGING INTERSTITIALS ───
const sectionContent = {
  strengths: [
    { tag:"💰 SALARY FACT", title:"AI skills = ₹6-12L more per year", body:"Across India's IT and BFSI sectors, professionals with demonstrable AI skills earn significantly more than peers at the same level. The premium gets bigger at senior levels — VPs with AI fluency earn ₹15-20L more." },
    { tag:"🎬 REAL TALK", title:"The AI skill gap is a career goldmine", body:"Being 'good at AI' in 2026 is like being 'good at Excel' in 2005. The people who lean in now will be the ones training everyone else — and earning premiums for it." },
  ],
  blindSpots: [
    { tag:"💡 PERSPECTIVE", title:"Nobody's using AI at full potential", body:"Even the top 1% of AI users say they're scratching the surface. The tools evolve faster than anyone can keep up. The goal isn't perfection — it's staying curious." },
    { tag:"🔮 THINK ABOUT THIS", title:"Your biggest blind spot isn't a tool", body:"Most people learn one way to use AI and stick with it. The real unlock? Experimenting with ONE new use case every week. Compound curiosity beats any single tool." },
  ],
  trends: [
    { tag:"🚀 WHAT'S COMING", title:"2026 is the year of AI agents", body:"Not chatbots — agents. AI that browses the web, fills forms, sends emails, and completes multi-step tasks while you sleep. Every major company is racing to ship them." },
    { tag:"🤯 PLOT TWIST", title:"Depth of AI use barely changed", body:"AI usage doubled in 6 months across every industry. But most people still use it for the same basic tasks. The gap between 'users' and 'power users' is widening fast." },
  ],
  actions: [
    { tag:"🎯 THE SECRET", title:"The 5-minute daily AI habit", body:"People who get the most from AI didn't start with a big project. They used it for ONE small thing daily — summarising an article, drafting a reply. Consistency beats intensity every time." },
    { tag:"💪 ALMOST THERE", title:"Your personal roadmap is building", body:"We're tailoring specific next steps to your exact experience, tools, and goals. Not generic tips — your personal 30-day action plan." },
  ],
  tools: [
    { tag:"🛠 PRO TIP", title:"Don't try to learn every AI tool", body:"The pros pick 2-3 tools and go DEEP. Better to know 80% of Claude than 10% of ten tools. Master your primary tool before chasing new shiny things." },
    { tag:"💡 GOOD NEWS", title:"The best AI tools are free", body:"Claude, ChatGPT, Gemini, Perplexity — all have generous free tiers. The bottleneck is never access. It's knowing what to ask and how to ask it." },
  ],
  career: [
    { tag:"💰 LIVE DATA", title:"We're searching real job boards right now", body:"Pulling current AI openings from Naukri, LinkedIn, and Indeed India — specific to your role and industry. These are roles you could actually apply to today." },
    { tag:"🚀 CAREER INTEL", title:"AI is creating entirely new job titles", body:"'Prompt Engineer', 'AI Operations Manager', 'GenAI Strategist' — these roles didn't exist 2 years ago. They now pay ₹25-80 LPA in India. The job market is being rewritten in real-time." },
  ],
  salary: [
    { tag:"💰 SALARY INTEL", title:"We're pulling real compensation data", body:"Searching live salary surveys and job postings for your exact role and industry. You'll see what AI-skilled professionals earn vs those without — specific to your experience level." },
    { tag:"📈 HIKE SEASON", title:"AI skills = bigger appraisal numbers", body:"Managers are now factoring 'AI adoption' into performance reviews. Those who can show how AI improved their output are seeing 2-3% higher hikes than peers. That's ₹1-3L extra per year compounding." },
  ],
};

function SectionLoading({ label, sectionKey }) {
  const [tipIdx, setTipIdx] = useState(0);
  const tips = sectionContent[sectionKey] || sectionContent.strengths;

  useEffect(() => {
    const t = setInterval(() => setTipIdx(i => (i+1) % tips.length), 8000);
    return () => clearInterval(t);
  }, [tips.length]);

  const tip = tips[tipIdx];
  const tagColor = tip.tag.includes("TIP")||tip.tag.includes("NEWS")||tip.tag.includes("ALMOST")?T.em:tip.tag.includes("SECRET")||tip.tag.includes("COMING")?"#c084fc":tip.tag.includes("REAL")||tip.tag.includes("PLOT")?"#fbbf24":"#fb7185";
  const tagBg = tip.tag.includes("TIP")||tip.tag.includes("NEWS")||tip.tag.includes("ALMOST")?`${T.em}12`:tip.tag.includes("SECRET")||tip.tag.includes("COMING")?`${T.acc}15`:tip.tag.includes("REAL")||tip.tag.includes("PLOT")?"rgba(251,191,36,0.12)":"rgba(251,113,133,0.12)";

  return (
    <div style={{ background:`linear-gradient(145deg,${T.card},${T.sf})`,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.4s ease" }}>
      <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:16 }}>
        <div style={{ width:18,height:18,border:`2px solid ${T.bdr}`,borderTopColor:T.acc,borderRadius:"50%",animation:"sp 0.8s linear infinite" }}/>
        <span style={{ fontSize:13,color:T.txD }}>{label}</span>
      </div>
      <div key={tipIdx} style={{ animation:"fi 0.4s ease" }}>
        <div style={{ display:"inline-block",padding:"3px 10px",borderRadius:6,fontSize:10,fontWeight:600,letterSpacing:0.5,marginBottom:8,background:tagBg,color:tagColor }}>{tip.tag}</div>
        <h4 style={{ fontSize:15,fontWeight:600,color:T.tx,marginBottom:6,lineHeight:1.3 }}>{tip.title}</h4>
        <p style={{ fontSize:13,color:T.tx2,lineHeight:1.6 }}>{tip.body}</p>
      </div>
    </div>
  );
}

// ─── VISUAL REPORT ───
function Rpt({ data, name, answers }) {
  const d = data; // parsed JSON
  const levelColors = { 1:"#ef4444",2:"#f97316",3:"#fbbf24",4:"#34d399",5:T.accL,6:"#c084fc" };
  const lvlColor = levelColors[d.level] || T.accL;
  const pct = d.percentile || 50;

  const handleDownloadPDF = () => {
    const sec = (title, content) => `<div style="break-inside:avoid;margin-bottom:18px;border:1px solid #ddd;border-radius:10px;padding:18px 20px"><h3 style="font-size:15px;color:#7c3aed;margin:0 0 10px">${title}</h3>${content}</div>`;
    const dt = new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
    let html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${name||"AI"} Pulse Check Report</title>
<style>@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Outfit',sans-serif;color:#1a1a2e;padding:32px 40px;max-width:800px;margin:0 auto;font-size:13px;line-height:1.6}
h1{font-size:28px;font-weight:700;margin-bottom:4px}h2{font-size:11px;color:#888;letter-spacing:2px;margin-bottom:24px}
h3{font-size:15px;color:#7c3aed}
.badge{display:inline-block;padding:2px 8px;border-radius:5px;font-size:10px;font-weight:600;margin-right:4px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:8px 0}
.grid-item{padding:10px;border:1px solid #eee;border-radius:8px;text-align:center}
.bar-wrap{height:6px;background:#eee;border-radius:3px;margin:4px 0 10px;overflow:hidden}
.bar-fill{height:100%;border-radius:3px}
.cert-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}
.cert-stat{padding:6px 8px;background:#f8f8fc;border-radius:6px;text-align:center;font-size:11px}
@media print{body{padding:20px}div{break-inside:avoid}}</style></head><body>`;

    // Header
    html += `<div style="text-align:center;margin-bottom:28px"><h1>${name?name+"'s":""} AI Pulse Check Report</h1><h2>GENERATED ${dt.toUpperCase()} • BENCHMARKED AGAINST LIVE DATA</h2><p style="font-size:12px;color:#7c3aed;margin-top:8px">by <a href="${BRAND.linkedin}" style="color:#7c3aed;text-decoration:none;font-weight:600">${BRAND.name}</a></p></div>`;

    // Level
    html += sec("🎯 Your AI Maturity Level", `<div style="font-size:22px;font-weight:700;color:${lvlColor};margin-bottom:6px">Level ${d.level}: ${d.levelName}</div><p>${d.levelDesc}</p><div style="margin-top:10px;padding:6px 14px;background:#f0ecff;border-radius:8px;display:inline-block;font-weight:600;color:#7c3aed">Top ${100-pct}% of professionals</div>`);

    // Quick Stats
    if(d.quickStats) html += `<div class="grid" style="margin-bottom:18px">${d.quickStats.map(s=>`<div class="grid-item"><div style="font-size:20px;font-weight:700;color:${s.color||"#7c3aed"}">${s.value}</div><div style="font-size:11px;color:#888">${s.label}</div></div>`).join("")}</div>`;

    // Peer Comparison
    if(d.comparisons) html += sec("📊 You vs Your Peers"+(d.peerGroup?` <span style="font-size:11px;color:#888;font-weight:400">(${d.peerGroup})</span>`:""), d.comparisons.map(c=>`<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:12px"><span>${c.label}</span><span style="color:#7c3aed">You: ${c.you}% | Avg: ${c.avg}%</span></div><div class="bar-wrap"><div class="bar-fill" style="width:${c.you}%;background:${c.you>=c.avg?"#7c3aed":"#f97316"}"></div></div></div>`).join("")+(d.peerInsight?`<p style="padding:8px 12px;background:#f0fdf4;border-left:3px solid #34d399;border-radius:6px;margin-top:8px">${d.peerInsight}</p>`:""));

    // Earning Power
    if(d.earningPower) html += sec("💰 AI & Your Earning Power", `<p style="font-size:16px;font-weight:600;color:#d97706;margin-bottom:12px">${d.earningPower.headline}</p><div class="grid" style="grid-template-columns:1fr 1fr auto"><div class="grid-item" style="border-color:#fecaca"><div style="font-size:11px;color:#888">Without AI</div><div style="font-size:18px;font-weight:700;color:#ef4444">${d.earningPower.salaryWithout}</div></div><div class="grid-item" style="border-color:#bbf7d0"><div style="font-size:11px;color:#888">With AI</div><div style="font-size:18px;font-weight:700;color:#22c55e">${d.earningPower.salaryWith}</div></div><div class="grid-item" style="border-color:#c4b5fd"><div style="font-size:11px;color:#888">Premium</div><div style="font-size:18px;font-weight:700;color:#7c3aed">+${d.earningPower.premium}</div></div></div>`+(d.earningPower.insights||[]).map(i=>`<p style="margin:4px 0;font-size:12px">${i.icon} ${i.text}</p>`).join(""));

    // Strengths
    if(d.strengths) html += sec("💪 What You're Doing Well", d.strengths.map(s=>`<div style="margin-bottom:8px;padding:8px 12px;background:#f0fdf4;border-radius:8px"><strong style="color:#166534">✓ ${s.title}</strong><br/>${s.detail}</div>`).join(""));

    // Blind Spots
    if(d.blindSpots) html += sec("🔍 Your Blind Spots", d.blindSpots.map(s=>`<div style="margin-bottom:8px;padding:8px 12px;background:#fff5f5;border-radius:8px"><strong style="color:#dc2626">△ ${s.title}</strong><br/>${s.detail}</div>`).join(""));

    // Trends
    if(d.trends) html += sec("🔥 What Top Performers Are Doing", d.trends.map(t=>`<div style="margin-bottom:6px"><strong>${t.icon||"→"} ${t.title}</strong> — ${t.detail}</div>`).join(""));

    // Actions
    if(d.actions) html += sec("🎯 Your 30-Day Action Plan", d.actions.map((a,i)=>`<div style="display:flex;gap:10px;margin-bottom:10px"><div style="width:24px;height:24px;border-radius:8px;background:#f0ecff;display:flex;align-items:center;justify-content:center;font-weight:700;color:#7c3aed;font-size:12px;flex-shrink:0">${i+1}</div><div><strong>${a.action}</strong><br/><span style="font-size:12px;color:#666">${a.detail}</span>${a.timeframe?` <span class="badge" style="background:#f0ecff;color:#7c3aed">${a.timeframe}</span>`:""}</div></div>`).join(""));

    // Tools
    if(d.tools) html += sec("🛠 Tools You Should Try", `<div class="grid">${d.tools.map(t=>`<div class="grid-item"><strong>${t.name}</strong><br/><span style="font-size:11px;color:#666">${t.why}</span><br/><span class="badge" style="background:${t.free?"#dcfce7;color:#166534":"#fef3c7;color:#92400e"}">${t.free?"FREE":"PAID"}</span></div>`).join("")}</div>`);

    // Learning Path
    if(d.learningPath) html += sec("📚 Your AI Learning Path — "+d.learningPath.headline, (d.learningPath.steps||[]).map((s,i)=>`<div style="margin-bottom:12px;padding:10px 14px;border:1px solid #eee;border-radius:8px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><strong>Step ${s.order}: ${s.title}</strong><div><span class="badge" style="background:${s.difficulty==="Beginner"?"#dcfce7;color:#166534":s.difficulty==="Intermediate"?"#fef3c7;color:#92400e":"#fecaca;color:#dc2626"}">${s.difficulty}</span><span class="badge" style="background:${s.cost==="Free"?"#dcfce7;color:#166534":"#fef3c7;color:#92400e"}">${s.cost}</span></div></div><p>${s.what}</p><p style="font-size:11px;color:#888">📍 ${s.where} • ⏱ ${s.duration}</p>${s.unlocks?`<p style="margin-top:4px;padding:4px 8px;background:#f0fdf4;border-radius:6px;font-size:12px;color:#166534">🔓 ${s.unlocks}</p>`:""}</div>`).join(""));

    // Certifications
    if(d.certifications) html += sec("🏆 Certifications That Actually Matter", d.certifications.map((c,i)=>`<div style="margin-bottom:14px;padding:12px 16px;border:1px solid #eee;border-radius:8px;position:relative"><span class="badge" style="position:absolute;top:-6px;right:10px;background:${i===0?"#dcfce7;color:#166534":i===1?"#f0ecff;color:#7c3aed":"#f3f4f6;color:#666"}">#${i+1}</span><strong style="font-size:14px">${c.name}</strong> <span style="color:#888">— ${c.provider}</span><p style="margin:6px 0">${c.whyThisOne}</p><div class="cert-stats"><div class="cert-stat"><div style="font-size:10px;color:#888">Cost</div><strong style="color:${c.cost==="Free"?"#166534":"#92400e"}">${c.cost}</strong></div><div class="cert-stat"><div style="font-size:10px;color:#888">Time</div><strong>${c.timeToComplete}</strong></div><div class="cert-stat"><div style="font-size:10px;color:#888">Salary Boost</div><strong style="color:#166534">${c.salaryImpact}</strong></div><div class="cert-stat"><div style="font-size:10px;color:#888">Resume</div><strong style="color:${c.resumePower==="High"?"#166534":"#92400e"}">${c.resumePower}</strong></div></div></div>`).join(""));

    // Career Paths
    if(d.careerPaths) html += sec("🚀 Career Paths You Could Take", d.careerPaths.map(p=>`<div style="margin-bottom:10px;padding:10px 14px;border:1px solid #eee;border-radius:8px;border-left:3px solid ${p.moveType==="Upward"?"#22c55e":p.moveType==="Pivot"?"#eab308":"#a78bfa"}"><div style="display:flex;justify-content:space-between"><div><strong>${p.role}</strong><br/><span style="font-size:11px;color:#888">from ${p.from}</span></div><div style="text-align:right"><strong style="color:#22c55e">${p.salaryRange}</strong></div></div><div style="margin:4px 0"><span class="badge" style="background:#f0ecff;color:#7c3aed">${p.moveType}</span><span class="badge" style="background:#fef3c7;color:#92400e">Demand: ${p.demand}</span></div><span style="font-size:12px;color:#666">Skills: ${p.skills}</span></div>`).join(""));

    // Live Jobs
    if(d.liveJobs) html += sec("📢 AI Roles Hiring Now"+(d.marketPulse?` <span style="font-size:11px;color:#22c55e;font-weight:400">${d.marketPulse}</span>`:""), d.liveJobs.map(j=>`<div style="display:flex;justify-content:space-between;padding:8px 12px;border:1px solid #eee;border-radius:8px;margin-bottom:6px"><div><strong>${j.title}</strong><br/><span style="font-size:12px;color:#888">${j.company} • ${j.location}</span></div><div style="text-align:right"><strong style="color:#22c55e">${j.salary}</strong><br/><span style="font-size:10px;color:#888">via ${j.source}</span></div></div>`).join(""));

    // Promotion
    if(d.promotionInsight) html += sec("⚡ Promotion Accelerator", `<strong style="color:#22c55e">${d.promotionInsight.title}</strong><p style="margin:8px 0">${d.promotionInsight.detail}</p><div class="grid" style="grid-template-columns:1fr 1fr"><div class="grid-item" style="border-color:#fecaca"><div style="font-size:11px;color:#888">Without AI Skills</div><div style="font-size:18px;font-weight:700;color:#ef4444">${d.promotionInsight.avgTimeWithout}</div><div style="font-size:10px;color:#888">to next level</div></div><div class="grid-item" style="border-color:#bbf7d0"><div style="font-size:11px;color:#888">With AI Skills</div><div style="font-size:18px;font-weight:700;color:#22c55e">${d.promotionInsight.avgTimeWith}</div><div style="font-size:10px;color:#888">to next level</div></div></div>`);

    // Fun fact
    if(d.funFact) html += `<div style="text-align:center;padding:16px 20px;background:#f8f7ff;border-radius:10px;margin-bottom:16px"><p style="font-size:13px;color:#555;font-style:italic">💡 ${d.funFact}</p></div>`;

    html += `<div style="text-align:center;padding:16px 0;border-top:1px solid #eee;font-size:11px;color:#aaa">AI Pulse Check Report • Generated ${dt} • Benchmarked against live data<br/><br/><a href="${BRAND.linkedin}" style="color:#7c3aed;text-decoration:none;font-weight:600;font-size:12px">Created by ${BRAND.name} — Connect on LinkedIn →</a></div></body></html>`;

    // Create blob and download
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const w = window.open(url, "_blank");
    if (w) {
      w.onload = () => { setTimeout(() => { w.print(); }, 500); };
    } else {
      // Fallback: download HTML file
      const a = document.createElement("a");
      a.href = url;
      a.download = `AI_Pulse_Report_${(name||"Report").replace(/\s+/g,"_")}_${new Date().toISOString().slice(0,10)}.html`;
      a.click();
    }
    URL.revokeObjectURL(url);
  };

  // Radial gauge
  const Gauge = ({ value, max, color, size=120, label }) => {
    const r = (size - 12) / 2;
    const circ = 2 * Math.PI * r;
    const filled = (value / max) * circ * 0.75; // 270 deg arc
    return (
      <div style={{ position:"relative",width:size,height:size,display:"flex",alignItems:"center",justifyContent:"center" }}>
        <svg width={size} height={size} style={{ transform:"rotate(135deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.bdr} strokeWidth={8} strokeDasharray={`${circ*0.75} ${circ*0.25}` } strokeLinecap="round"/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8} strokeDasharray={`${filled} ${circ-filled}`} strokeLinecap="round" style={{ transition:"stroke-dasharray 1.5s ease" }}/>
        </svg>
        <div style={{ position:"absolute",textAlign:"center" }}>
          <div style={{ fontSize:size*0.28,fontWeight:700,color }}>{value}</div>
          <div style={{ fontSize:9,color:T.txD,marginTop:-2 }}>{label}</div>
        </div>
      </div>
    );
  };

  const ScoreBar = ({ label, you, avg, max=100 }) => (
    <div style={{ marginBottom:14 }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
        <span style={{ fontSize:13,color:T.tx2 }}>{label}</span>
        <div style={{ display:"flex",gap:12 }}>
          <span className="mn" style={{ fontSize:11,color:T.accL }}>You: {you}%</span>
          <span className="mn" style={{ fontSize:11,color:T.txD }}>Avg: {avg}%</span>
        </div>
      </div>
      <div style={{ position:"relative",height:8,background:T.bdr,borderRadius:4,overflow:"hidden" }}>
        <div style={{ position:"absolute",height:"100%",width:`${avg}%`,background:`${T.txD}50`,borderRadius:4,transition:"width 1s ease" }}/>
        <div style={{ position:"absolute",height:"100%",width:`${you}%`,background:you>=avg?`linear-gradient(90deg,${T.acc},${T.accL})`:`linear-gradient(90deg,#f97316,#fbbf24)`,borderRadius:4,transition:"width 1.2s ease" }}/>
      </div>
    </div>
  );

  const StatCard = ({ icon, value, label, color=T.accL }) => (
    <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:12,padding:"14px 16px",textAlign:"center",flex:"1 1 140px" }}>
      <div style={{ fontSize:22,marginBottom:4 }}>{icon}</div>
      <div style={{ fontSize:22,fontWeight:700,color }}>{value}</div>
      <div style={{ fontSize:11,color:T.txD,marginTop:2 }}>{label}</div>
    </div>
  );

  return (
    <div style={{ maxWidth:680,margin:"0 auto",padding:"24px 16px",animation:"fi 0.5s ease" }}>
      {/* ── HEADER ── */}
      <div style={{ textAlign:"center",marginBottom:32,animation:"u 0.5s ease" }}>
        <div className="mn" style={{ fontSize:10,color:T.acc,letterSpacing:2,marginBottom:8 }}>AI PULSE CHECK</div>
        <h1 className="sr" style={{ fontSize:34,fontWeight:400,fontStyle:"italic",marginBottom:6 }}>{name ? `${name}'s` : "Your"} AI Profile</h1>
        <p className="mn" style={{ fontSize:11,color:T.txD }}>{new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}).toUpperCase()} • LIVE BENCHMARKED</p>
      </div>

      {/* ── HERO: LEVEL + GAUGE ── */}
      <div style={{ background:`linear-gradient(135deg, ${T.card}, ${T.sf})`,border:`1px solid ${T.bdr}`,borderRadius:18,padding:"28px 24px",marginBottom:16,animation:"u 0.5s ease 0.05s both",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",top:-40,right:-40,width:160,height:160,borderRadius:"50%",background:`radial-gradient(circle,${lvlColor}15,transparent)`,pointerEvents:"none" }}/>
        <div style={{ display:"flex",alignItems:"center",gap:24,flexWrap:"wrap",justifyContent:"center" }}>
          <Gauge value={d.level} max={6} color={lvlColor} size={130} label="of 6"/>
          <div style={{ flex:1,minWidth:200 }}>
            <div className="mn" style={{ fontSize:10,color:lvlColor,letterSpacing:1.5,marginBottom:6 }}>MATURITY LEVEL</div>
            <h2 style={{ fontSize:24,fontWeight:700,marginBottom:6 }}>Level {d.level}: <span style={{ color:lvlColor }}>{d.levelName}</span></h2>
            <p style={{ fontSize:14,color:T.tx2,lineHeight:1.6,marginBottom:12 }}>{d.levelDesc}</p>
            {/* Percentile bar */}
            <div style={{ position:"relative",height:28,background:T.bdr,borderRadius:14,overflow:"hidden" }}>
              <div style={{ height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${T.acc},${lvlColor})`,borderRadius:14,transition:"width 1.5s ease",display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:10 }}>
                <span className="mn" style={{ fontSize:11,color:"#fff",fontWeight:600 }}>Top {100-pct}%</span>
              </div>
            </div>
            <div style={{ display:"flex",justifyContent:"space-between",marginTop:4 }}>
              <span style={{ fontSize:10,color:T.txD }}>Bottom</span>
              <span style={{ fontSize:10,color:T.txD }}>Top 1%</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── QUICK STATS ── */}
      <div style={{ display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",animation:"u 0.5s ease 0.1s both" }}>
        {(d.quickStats||[]).map((s,i) => <StatCard key={i} icon={s.icon} value={s.value} label={s.label} color={s.color||T.accL}/>)}
      </div>

      {/* ── PEER COMPARISON ── */}
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.15s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:16 }}>
          <span style={{ fontSize:18 }}>📊</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>You vs Your Peers</h3>
          <span className="mn" style={{ fontSize:10,color:T.txD,marginLeft:"auto" }}>{d.peerGroup||"Industry avg"}</span>
        </div>
        {(d.comparisons||[]).map((c,i) => <ScoreBar key={i} label={c.label} you={c.you} avg={c.avg}/>)}
        {d.peerInsight && <p style={{ fontSize:13,color:T.tx2,lineHeight:1.6,marginTop:8,padding:"10px 14px",background:`${T.em}08`,borderRadius:10,borderLeft:`3px solid ${T.em}` }}>{d.peerInsight}</p>}
      </div>

      {/* ── EARNING POWER 💰 ── */}
      {d.earningPower ? (
      <div style={{ background:`linear-gradient(145deg,${T.card},#1a1520)`,border:`1px solid #fbbf2430`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.18s both",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",top:-20,right:-20,width:120,height:120,borderRadius:"50%",background:"radial-gradient(circle,rgba(251,191,36,0.08),transparent)",pointerEvents:"none" }}/>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <span style={{ fontSize:18 }}>💰</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>AI & Your Earning Power</h3>
        </div>
        {/* Headline */}
        <p style={{ fontSize:16,fontWeight:600,color:"#fbbf24",marginBottom:16,lineHeight:1.4 }}>{d.earningPower.headline}</p>
        {/* Salary comparison */}
        <div style={{ display:"flex",gap:10,marginBottom:16,flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 140px",padding:"14px 16px",background:"rgba(251,113,133,0.06)",borderRadius:12,border:"1px solid rgba(251,113,133,0.15)",textAlign:"center" }}>
            <div style={{ fontSize:11,color:T.txD,marginBottom:4 }}>Without AI Skills</div>
            <div style={{ fontSize:20,fontWeight:700,color:"#fb7185" }}>{d.earningPower.salaryWithout}</div>
          </div>
          <div style={{ flex:"1 1 140px",padding:"14px 16px",background:"rgba(52,211,153,0.06)",borderRadius:12,border:`1px solid ${T.em}25`,textAlign:"center" }}>
            <div style={{ fontSize:11,color:T.txD,marginBottom:4 }}>With AI Skills</div>
            <div style={{ fontSize:20,fontWeight:700,color:T.em }}>{d.earningPower.salaryWith}</div>
          </div>
          <div style={{ flex:"1 1 80px",padding:"14px 16px",background:`${T.acc}10`,borderRadius:12,border:`1px solid ${T.acc}25`,textAlign:"center",display:"flex",flexDirection:"column",justifyContent:"center" }}>
            <div style={{ fontSize:11,color:T.txD,marginBottom:2 }}>Premium</div>
            <div style={{ fontSize:22,fontWeight:700,color:T.accL }}>+{d.earningPower.premium}</div>
          </div>
        </div>
        {/* Insights */}
        {(d.earningPower.insights||[]).map((ins,i) => (
          <div key={i} style={{ display:"flex",gap:10,marginBottom:8,padding:"8px 12px",background:`${T.sf}`,borderRadius:10 }}>
            <span style={{ fontSize:14,flexShrink:0 }}>{ins.icon}</span>
            <p style={{ fontSize:13,color:T.tx2,lineHeight:1.55 }}>{ins.text}</p>
          </div>
        ))}
      </div>
      ) : d.comparisons ? <SectionLoading label="Researching salary & career data..." sectionKey="salary" /> : null}

      {/* ── STRENGTHS ── */}
      {d.strengths ? (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.2s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <span style={{ fontSize:18 }}>💪</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>What You're Doing Well</h3>
        </div>
        {(d.strengths||[]).map((s,i) => (
          <div key={i} style={{ display:"flex",gap:12,marginBottom:12,padding:"10px 14px",background:`${T.em}08`,borderRadius:10 }}>
            <span style={{ color:T.em,fontSize:16,flexShrink:0,marginTop:1 }}>✓</span>
            <div>
              <div style={{ fontSize:14,fontWeight:600,color:T.tx,marginBottom:2 }}>{s.title}</div>
              <div style={{ fontSize:13,color:T.tx2,lineHeight:1.5 }}>{s.detail}</div>
            </div>
          </div>
        ))}
      </div>
      ) : <SectionLoading label="Analysing your strengths..." sectionKey="strengths" />}

      {/* ── BLIND SPOTS ── */}
      {d.blindSpots ? (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.25s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <span style={{ fontSize:18 }}>🔍</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Your Blind Spots</h3>
        </div>
        {(d.blindSpots||[]).map((s,i) => (
          <div key={i} style={{ display:"flex",gap:12,marginBottom:12,padding:"10px 14px",background:"rgba(251,113,133,0.06)",borderRadius:10 }}>
            <span style={{ color:"#fb7185",fontSize:16,flexShrink:0,marginTop:1 }}>△</span>
            <div>
              <div style={{ fontSize:14,fontWeight:600,color:T.tx,marginBottom:2 }}>{s.title}</div>
              <div style={{ fontSize:13,color:T.tx2,lineHeight:1.5 }}>{s.detail}</div>
            </div>
          </div>
        ))}
      </div>
      ) : d.strengths ? <SectionLoading label="Identifying blind spots..." sectionKey="blindSpots" /> : null}

      {/* ── INDUSTRY TRENDS ── */}
      {d.trends ? (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.3s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <span style={{ fontSize:18 }}>🔥</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>What Top Performers Are Doing</h3>
        </div>
        {(d.trends||[]).map((t,i) => (
          <div key={i} style={{ display:"flex",gap:12,marginBottom:10,padding:"10px 14px",background:`${T.acc}08`,borderRadius:10 }}>
            <span style={{ fontSize:14,flexShrink:0,marginTop:1 }}>{t.icon||"→"}</span>
            <div style={{ fontSize:13,color:T.tx2,lineHeight:1.6 }}><strong style={{ color:T.tx }}>{t.title}</strong> — {t.detail}</div>
          </div>
        ))}
      </div>
      ) : d.blindSpots ? <SectionLoading label="Researching industry trends..." sectionKey="trends" /> : null}

      {/* ── 30 DAY ACTION PLAN ── */}
      {d.actions ? (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.35s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <span style={{ fontSize:18 }}>🎯</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Your 30-Day Action Plan</h3>
        </div>
        {(d.actions||[]).map((a,i) => (
          <div key={i} style={{ display:"flex",gap:14,marginBottom:14 }}>
            <div style={{ width:32,height:32,borderRadius:10,background:`${T.acc}15`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
              <span className="mn" style={{ fontSize:12,color:T.accL,fontWeight:700 }}>{i+1}</span>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14,fontWeight:600,color:T.tx,marginBottom:2 }}>{a.action}</div>
              <div style={{ fontSize:12,color:T.txD }}>{a.detail}</div>
              {a.timeframe && <span className="mn" style={{ fontSize:10,color:T.acc,marginTop:4,display:"inline-block" }}>{a.timeframe}</span>}
            </div>
          </div>
        ))}
      </div>
      ) : d.trends ? <SectionLoading label="Building your action plan..." sectionKey="actions" /> : null}

      {/* ── TOOLS TO TRY ── */}
      {d.tools ? (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.4s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:14 }}>
          <span style={{ fontSize:18 }}>🛠</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Tools You Should Try</h3>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:10 }}>
          {(d.tools||[]).map((t,i) => (
            <div key={i} style={{ padding:"14px 16px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}` }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6 }}>
                <span style={{ fontSize:15,fontWeight:600,color:T.tx }}>{t.name}</span>
                <span className="mn" style={{ fontSize:10,padding:"2px 8px",borderRadius:6,background:t.free?`${T.em}15`:"rgba(251,191,36,0.12)",color:t.free?T.em:"#fbbf24" }}>{t.free?"FREE":"PAID"}</span>
              </div>
              <div style={{ fontSize:12,color:T.tx2,lineHeight:1.5,marginBottom:4 }}>{t.why}</div>
            </div>
          ))}
        </div>
      </div>
      ) : d.actions ? <SectionLoading label="Finding tool recommendations..." sectionKey="tools" /> : null}

      {/* ── LEARNING PATH 📚 ── */}
      {d.learningPath ? (
      <div style={{ background:`linear-gradient(145deg,${T.card},#101520)`,border:`1px solid ${T.acc}20`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.42s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
          <span style={{ fontSize:18 }}>📚</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Your AI Learning Path</h3>
        </div>
        <p style={{ fontSize:14,fontWeight:500,color:T.accL,marginBottom:16 }}>{d.learningPath.headline}</p>
        <div style={{ position:"relative",paddingLeft:20 }}>
          {/* Vertical timeline line */}
          <div style={{ position:"absolute",left:7,top:8,bottom:8,width:2,background:`linear-gradient(180deg,${T.acc},${T.em})`,borderRadius:1 }}/>
          {(d.learningPath.steps||[]).map((s,i) => {
            const diffColor = s.difficulty==="Beginner"?T.em:s.difficulty==="Intermediate"?"#fbbf24":"#fb7185";
            return (
              <div key={i} style={{ position:"relative",marginBottom:16,paddingLeft:20 }}>
                {/* Timeline dot */}
                <div style={{ position:"absolute",left:-20,top:6,width:16,height:16,borderRadius:"50%",background:T.bg,border:`2.5px solid ${i<2?T.acc:i<3?"#fbbf24":T.em}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
                  <span className="mn" style={{ fontSize:8,color:T.tx,fontWeight:700 }}>{s.order}</span>
                </div>
                <div style={{ padding:"12px 16px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}` }}>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6,flexWrap:"wrap",gap:6 }}>
                    <h4 style={{ fontSize:14,fontWeight:600,color:T.tx }}>{s.title}</h4>
                    <div style={{ display:"flex",gap:4 }}>
                      <span className="mn" style={{ fontSize:9,padding:"2px 7px",borderRadius:5,background:`${diffColor}15`,color:diffColor }}>{s.difficulty}</span>
                      <span className="mn" style={{ fontSize:9,padding:"2px 7px",borderRadius:5,background:s.cost==="Free"||s.cost==="₹0"?`${T.em}15`:`rgba(251,191,36,0.12)`,color:s.cost==="Free"||s.cost==="₹0"?T.em:"#fbbf24" }}>{s.cost}</span>
                    </div>
                  </div>
                  <p style={{ fontSize:13,color:T.tx2,lineHeight:1.5,marginBottom:6 }}>{s.what}</p>
                  <div style={{ display:"flex",gap:12,flexWrap:"wrap",fontSize:11,color:T.txD }}>
                    <span>📍 {s.where}</span>
                    <span>⏱ {s.duration}</span>
                  </div>
                  {s.unlocks && (
                    <div style={{ marginTop:8,padding:"6px 10px",background:`${T.em}08`,borderRadius:8,fontSize:12,color:T.em }}>
                      🔓 {s.unlocks}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      ) : d.tools ? <SectionLoading label="Building your learning roadmap..." sectionKey="trends" /> : null}

      {/* ── CERTIFICATIONS 🏆 ── */}
      {d.certifications ? (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.44s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
          <span style={{ fontSize:18 }}>🏆</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Certifications That Actually Matter</h3>
        </div>
        <p style={{ fontSize:12,color:T.txD,marginBottom:16 }}>Ranked by impact for your specific role — not a generic list</p>
        <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
          {(d.certifications||[]).map((c,i) => {
            const rpColor = c.resumePower==="High"?T.em:"#fbbf24";
            return (
              <div key={i} style={{ padding:"16px 18px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}`,position:"relative" }}>
                {/* Rank badge */}
                <div style={{ position:"absolute",top:-6,right:12,padding:"2px 10px",borderRadius:6,background:i===0?`${T.em}20`:i===1?`${T.acc}15`:`${T.bdr}`,border:`1px solid ${i===0?T.em:i===1?T.acc:T.bdr}50` }}>
                  <span className="mn" style={{ fontSize:10,fontWeight:700,color:i===0?T.em:i===1?T.accL:T.txD }}>#{i+1}</span>
                </div>
                <div style={{ marginBottom:8 }}>
                  <h4 style={{ fontSize:15,fontWeight:600,color:T.tx,marginBottom:2 }}>{c.name}</h4>
                  <span style={{ fontSize:12,color:T.tx2 }}>{c.provider}</span>
                </div>
                {/* Why this one */}
                <p style={{ fontSize:13,color:T.tx2,lineHeight:1.5,marginBottom:10 }}>{c.whyThisOne}</p>
                {/* Stats grid */}
                <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(100px,1fr))",gap:8 }}>
                  <div style={{ padding:"8px 10px",background:T.bg,borderRadius:8,textAlign:"center" }}>
                    <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Cost</div>
                    <div style={{ fontSize:13,fontWeight:600,color:c.cost==="Free"||c.cost==="₹0"?T.em:"#fbbf24" }}>{c.cost}</div>
                  </div>
                  <div style={{ padding:"8px 10px",background:T.bg,borderRadius:8,textAlign:"center" }}>
                    <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Time</div>
                    <div style={{ fontSize:13,fontWeight:600,color:T.tx }}>{c.timeToComplete}</div>
                  </div>
                  <div style={{ padding:"8px 10px",background:T.bg,borderRadius:8,textAlign:"center" }}>
                    <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Salary Boost</div>
                    <div style={{ fontSize:13,fontWeight:600,color:T.em }}>{c.salaryImpact}</div>
                  </div>
                  <div style={{ padding:"8px 10px",background:T.bg,borderRadius:8,textAlign:"center" }}>
                    <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Resume Power</div>
                    <div style={{ fontSize:13,fontWeight:600,color:rpColor }}>{c.resumePower}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      ) : d.learningPath ? <SectionLoading label="Finding certifications for your role..." sectionKey="actions" /> : null}

      {/* ── CAREER PATHWAYS 🚀 ── */}
      {d.careerPaths && (
      <div style={{ background:`linear-gradient(145deg,${T.card},#12151f)`,border:`1px solid ${T.acc}20`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.45s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
          <span style={{ fontSize:18 }}>🚀</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Career Paths You Could Take</h3>
        </div>
        <p style={{ fontSize:12,color:T.txD,marginBottom:16 }}>Based on your role, experience, and industry — realistic moves with AI skills</p>
        <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
          {(d.careerPaths||[]).map((p,i) => {
            const demandColor = p.demand==="Extreme"?"#fb7185":p.demand==="Very High"?T.em:T.accL;
            const moveColor = p.moveType==="Upward"?T.em:p.moveType==="Pivot"?"#fbbf24":T.accL;
            return (
              <div key={i} style={{ padding:"14px 16px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}`,position:"relative",overflow:"hidden" }}>
                <div style={{ position:"absolute",top:0,left:0,width:3,height:"100%",background:moveColor,borderRadius:"3px 0 0 3px" }}/>
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6,flexWrap:"wrap",gap:6 }}>
                  <div>
                    <div style={{ fontSize:15,fontWeight:600,color:T.tx }}>{p.role}</div>
                    <div style={{ fontSize:11,color:T.txD,marginTop:2 }}>from {p.from}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:15,fontWeight:700,color:T.em }}>{p.salaryRange}</div>
                  </div>
                </div>
                <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:6 }}>
                  <span className="mn" style={{ fontSize:9,padding:"2px 8px",borderRadius:5,background:`${moveColor}15`,color:moveColor }}>{p.moveType}</span>
                  <span className="mn" style={{ fontSize:9,padding:"2px 8px",borderRadius:5,background:`${demandColor}15`,color:demandColor }}>DEMAND: {p.demand}</span>
                </div>
                <div style={{ fontSize:12,color:T.tx2 }}>Skills needed: {p.skills}</div>
              </div>
            );
          })}
        </div>
      </div>
      )}

      {/* ── LIVE HIRING 📢 ── */}
      {d.liveJobs && (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.5s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
          <span style={{ fontSize:18 }}>📢</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>AI Roles Hiring Right Now</h3>
          <span style={{ width:8,height:8,borderRadius:"50%",background:"#fb7185",animation:"pulse 2s ease-in-out infinite",marginLeft:4 }}/>
        </div>
        {d.marketPulse && <p style={{ fontSize:13,color:T.em,marginBottom:14,fontWeight:500 }}>{d.marketPulse}</p>}
        <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
          {(d.liveJobs||[]).map((j,i) => (
            <div key={i} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",background:T.sf,borderRadius:10,border:`1px solid ${T.bdr}`,flexWrap:"wrap",gap:8 }}>
              <div style={{ flex:"1 1 200px" }}>
                <div style={{ fontSize:14,fontWeight:600,color:T.tx }}>{j.title}</div>
                <div style={{ fontSize:12,color:T.tx2,marginTop:2 }}>{j.company} • {j.location}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:14,fontWeight:700,color:T.em }}>{j.salary}</div>
                <div className="mn" style={{ fontSize:9,color:T.txD,marginTop:2 }}>via {j.source}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* ── PROMOTION ACCELERATOR ⚡ ── */}
      {d.promotionInsight && (
      <div style={{ background:`linear-gradient(145deg,${T.card},#151218)`,border:`1px solid ${T.em}20`,borderRadius:16,padding:"22px 24px",marginBottom:16,animation:"u 0.5s ease 0.55s both" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:12 }}>
          <span style={{ fontSize:18 }}>⚡</span>
          <h3 style={{ fontSize:15,fontWeight:600 }}>Promotion Accelerator</h3>
        </div>
        <h4 style={{ fontSize:15,fontWeight:600,color:T.em,marginBottom:8 }}>{d.promotionInsight.title}</h4>
        <p style={{ fontSize:13,color:T.tx2,lineHeight:1.6,marginBottom:16 }}>{d.promotionInsight.detail}</p>
        {/* Timeline comparison */}
        <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 150px",padding:"14px 16px",background:"rgba(251,113,133,0.06)",borderRadius:12,border:"1px solid rgba(251,113,133,0.15)",textAlign:"center" }}>
            <div style={{ fontSize:11,color:T.txD,marginBottom:6 }}>Without AI Skills</div>
            <div style={{ fontSize:20,fontWeight:700,color:"#fb7185" }}>{d.promotionInsight.avgTimeWithout}</div>
            <div style={{ fontSize:10,color:T.txD,marginTop:2 }}>to next level</div>
          </div>
          <div style={{ flex:"1 1 150px",padding:"14px 16px",background:`${T.em}08`,borderRadius:12,border:`1px solid ${T.em}20`,textAlign:"center" }}>
            <div style={{ fontSize:11,color:T.txD,marginBottom:6 }}>With AI Skills</div>
            <div style={{ fontSize:20,fontWeight:700,color:T.em }}>{d.promotionInsight.avgTimeWith}</div>
            <div style={{ fontSize:10,color:T.txD,marginTop:2 }}>to next level</div>
          </div>
        </div>
      </div>
      )}

      {/* ── CAREER SECTION LOADING ── */}
      {!d.careerPaths && d.tools && (
        <SectionLoading label="Searching live job market data..." sectionKey="career" />
      )}

      {/* ── FUN FACT ── */}
      {d.funFact && (
        <div style={{ background:`linear-gradient(135deg,${T.acc}12,${T.card})`,border:`1px solid ${T.acc}25`,borderRadius:16,padding:"20px 24px",marginBottom:16,animation:"u 0.5s ease 0.45s both",textAlign:"center" }}>
          <span style={{ fontSize:24,display:"block",marginBottom:8 }}>💡</span>
          <p style={{ fontSize:14,color:T.tx2,lineHeight:1.6,fontStyle:"italic" }}>{d.funFact}</p>
        </div>
      )}

      {/* ── FOOTER ── */}
      <div style={{ textAlign:"center",padding:"28px 0",marginTop:8,borderTop:`1px solid ${T.bdr}` }}>
        <p style={{ fontSize:12,color:T.txD,marginBottom:14 }}>Benchmarked against live data • {new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</p>
        <div style={{ display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",marginBottom:20 }}>
          <button onClick={handleDownloadPDF} className="no-print" style={{ padding:"12px 28px",background:"linear-gradient(135deg,#fbbf24,#f59e0b)",border:"none",borderRadius:10,color:"#000",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif",display:"flex",alignItems:"center",gap:8 }}>
            <span>📄</span> Download PDF
          </button>
          <button onClick={()=>window.location.reload()} className="no-print" style={{ padding:"12px 24px",background:grad,border:"none",borderRadius:10,color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>Take Again</button>
        </div>
        {/* Creator branding */}
        <div style={{ paddingTop:16,borderTop:`1px solid ${T.bdr}` }}>
          <p style={{ fontSize:11,color:T.txD,marginBottom:8 }}>Created by</p>
          <a href={BRAND.linkedin} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:8,textDecoration:"none",padding:"8px 16px",background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:10,transition:"all 0.2s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.acc;e.currentTarget.style.background=T.accS}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.bdr;e.currentTarget.style.background=T.sf}}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill={T.accL}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <span style={{ fontSize:13,fontWeight:600,color:T.tx }}>{BRAND.name}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── STORAGE HELPERS ───
async function saveResponse(answers) {
  try {
    const id = `resp:${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
    const entry = { ...answers, _ts: new Date().toISOString(), _id: id };
    await window.storage.set(id, JSON.stringify(entry), true);
    // Update counter
    let count = 0;
    try {
      const c = await window.storage.get("meta:count", true);
      count = c ? parseInt(c.value, 10) : 0;
    } catch(e) { /* first entry */ }
    await window.storage.set("meta:count", String(count + 1), true);
    return true;
  } catch (e) { console.error("Save failed:", e); return false; }
}

async function loadAllResponses() {
  try {
    const keysResult = await window.storage.list("resp:", true);
    if (!keysResult || !keysResult.keys || keysResult.keys.length === 0) return [];
    const responses = [];
    for (const key of keysResult.keys) {
      try {
        const r = await window.storage.get(key, true);
        if (r && r.value) responses.push(JSON.parse(r.value));
      } catch(e) { /* skip corrupted */ }
    }
    return responses.sort((a, b) => (b._ts || "").localeCompare(a._ts || ""));
  } catch (e) { console.error("Load failed:", e); return []; }
}

async function getCount() {
  try {
    const c = await window.storage.get("meta:count", true);
    return c ? parseInt(c.value, 10) : 0;
  } catch(e) { return 0; }
}

// ─── ADMIN DASHBOARD ───
function Admin({ onClose }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const responses = await loadAllResponses();
      setData(responses);
      setLoading(false);
    })();
  }, []);

  if (loading) return (
    <div style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:T.bg }}>
      <div style={{ width:40,height:40,border:`3px solid ${T.bdr}`,borderTopColor:T.acc,borderRadius:"50%",animation:"sp 0.8s linear infinite" }}/>
    </div>
  );

  const total = data.length;
  const countBy = (key) => {
    const m = {};
    data.forEach(d => { const v = d[key]; if (v) m[v] = (m[v]||0) + 1; });
    return Object.entries(m).sort((a,b) => b[1] - a[1]);
  };
  const countMulti = (key) => {
    const m = {};
    data.forEach(d => { const v = d[key]; if (Array.isArray(v)) v.forEach(x => m[x] = (m[x]||0) + 1); });
    return Object.entries(m).sort((a,b) => b[1] - a[1]);
  };

  const roles = countBy("role");
  const industries = countBy("industry");
  const stages = countBy("ai_stage");
  const tools = countMulti("tools_used");
  const primTools = countBy("primary_tool");
  const frequencies = countBy("frequency");
  const goals = countBy("goal");
  const barriers = countMulti("barriers");

  const Bar = ({ label, count, max, color }) => (
    <div style={{ marginBottom:8 }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:3 }}>
        <span style={{ fontSize:13,color:T.tx2,maxWidth:"70%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{label}</span>
        <span className="mn" style={{ fontSize:12,color:T.tx }}>{count} <span style={{ color:T.txD }}>({max>0?Math.round(count/max*100):0}%)</span></span>
      </div>
      <div style={{ height:6,background:T.bdr,borderRadius:3,overflow:"hidden" }}>
        <div style={{ height:"100%",width:`${max>0?(count/max*100):0}%`,background:color||T.acc,borderRadius:3,transition:"width 0.4s ease" }}/>
      </div>
    </div>
  );

  const Card = ({ title, children, delay=0 }) => (
    <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:14,padding:"20px 22px",animation:`u 0.4s ease ${delay}s both` }}>
      <h3 style={{ fontSize:13,fontWeight:600,color:T.accL,marginBottom:14,textTransform:"uppercase",letterSpacing:1 }}>{title}</h3>
      {children}
    </div>
  );

  // Recent submissions
  const recent = data.slice(0, 10);

  return (
    <div style={{ minHeight:"100vh",background:T.bg,padding:"20px 16px",maxWidth:800,margin:"0 auto" }}>
      {/* Header */}
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,animation:"u 0.4s ease" }}>
        <div>
          <div className="mn" style={{ fontSize:10,color:T.acc,letterSpacing:2,marginBottom:4 }}>ADMIN DASHBOARD</div>
          <h1 style={{ fontSize:24,fontWeight:700 }}>Survey Analytics</h1>
        </div>
        <button onClick={onClose} style={{ padding:"8px 16px",background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:8,color:T.tx2,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>← Back</button>
      </div>

      {/* Hero stats */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12,marginBottom:24,animation:"u 0.4s ease 0.05s both" }}>
        {[
          { label:"Total Responses", val:total, color:T.acc },
          { label:"Industries", val:industries.length, color:T.em },
          { label:"Roles", val:roles.length, color:"#fbbf24" },
          { label:"AI Builders", val:data.filter(d=>d.ai_stage==="Building with AI").length, color:"#fb7185" },
        ].map(s => (
          <div key={s.label} style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:12,padding:"16px 18px",textAlign:"center" }}>
            <div style={{ fontSize:32,fontWeight:700,color:s.color,marginBottom:4 }}>{s.val}</div>
            <div style={{ fontSize:11,color:T.txD,letterSpacing:0.5 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:14,marginBottom:24 }}>
        <Card title="AI Journey Stage" delay={0.1}>
          {stages.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            stages.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color={
              l==="Building with AI"?"#fb7185":l==="Power user"?T.acc:l==="Regular user"?T.accL:l==="Just exploring"?"#fbbf24":T.txD
            }/>)}
        </Card>
        <Card title="Industry Breakdown" delay={0.15}>
          {industries.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            industries.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color={T.em}/>)}
        </Card>
        <Card title="Role Distribution" delay={0.2}>
          {roles.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            roles.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color="#fbbf24"/>)}
        </Card>
        <Card title="Most Used Tools" delay={0.25}>
          {tools.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            tools.slice(0,8).map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color={T.acc}/>)}
        </Card>
        <Card title="Primary AI Tool" delay={0.3}>
          {primTools.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            primTools.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color={T.accL}/>)}
        </Card>
        <Card title="Usage Frequency" delay={0.35}>
          {frequencies.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            frequencies.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color={T.em}/>)}
        </Card>
        <Card title="Top Barriers" delay={0.4}>
          {barriers.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            barriers.slice(0,6).map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color="#fb7185"/>)}
        </Card>
        <Card title="6-Month Goals" delay={0.45}>
          {goals.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            goals.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color="#fbbf24"/>)}
        </Card>
      </div>

      {/* Recent submissions table */}
      <Card title={`Recent Submissions (${Math.min(10,total)} of ${total})`} delay={0.5}>
        {recent.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No submissions yet. Share the survey!</p> : (
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%",borderCollapse:"collapse",fontSize:13 }}>
              <thead>
                <tr style={{ borderBottom:`1px solid ${T.bdr}` }}>
                  {["Name","Role","Industry","AI Stage","Date"].map(h => (
                    <th key={h} style={{ textAlign:"left",padding:"8px 10px",color:T.txD,fontWeight:500,fontSize:11,textTransform:"uppercase",letterSpacing:1 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((r,i) => (
                  <tr key={i} style={{ borderBottom:`1px solid ${T.bdr}15` }}>
                    <td style={{ padding:"8px 10px",color:T.tx }}>{r.name||"—"}</td>
                    <td style={{ padding:"8px 10px",color:T.tx2 }}>{(r.role||"—").split("/")[0].trim()}</td>
                    <td style={{ padding:"8px 10px",color:T.tx2 }}>{(r.industry||"—").split("/")[0].trim()}</td>
                    <td style={{ padding:"8px 10px" }}>
                      <span style={{ padding:"2px 8px",borderRadius:6,fontSize:11,fontWeight:500,
                        background: r.ai_stage==="Building with AI"?"rgba(251,113,133,0.15)":r.ai_stage==="Power user"?T.accS:r.ai_stage==="Regular user"?"rgba(162,251,254,0.1)":"rgba(251,191,36,0.1)",
                        color: r.ai_stage==="Building with AI"?"#fb7185":r.ai_stage==="Power user"?T.accL:r.ai_stage==="Regular user"?T.em:"#fbbf24",
                      }}>{r.ai_stage||"—"}</span>
                    </td>
                    <td style={{ padding:"8px 10px",color:T.txD }} className="mn">{r._ts ? new Date(r._ts).toLocaleDateString("en-GB",{day:"2-digit",month:"short"}) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div style={{ textAlign:"center",padding:"32px 0",color:T.txD,fontSize:12 }}>
        Data is stored across all users who take this survey via shared storage.
      </div>
    </div>
  );
}

// ─── APP ───
export default function App() {
  const [ph, setPh] = useState("intro");
  const [ans, setAns] = useState({});
  const [qi, setQi] = useState(0);
  const [rpt, setRpt] = useState(null);
  const [err, setErr] = useState("");
  const [tapCount, setTapCount] = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);
  const [respCount, setRespCount] = useState(null);

  // Load response count on mount
  useEffect(() => { getCount().then(c => setRespCount(c)); }, []);

  // Secret admin: tap "AI PULSE CHECK" header 5 times
  const handleHeaderTap = () => {
    const next = tapCount + 1;
    setTapCount(next);
    if (next >= 5) { setShowAdmin(true); setTapCount(0); }
    // Reset tap count after 3 seconds of no taps
    setTimeout(() => setTapCount(0), 3000);
  };

  if (showAdmin) return (
    <>
      <style>{CSS}</style>
      <Admin onClose={() => setShowAdmin(false)} />
    </>
  );

  const qs = buildQuestions(ans);
  const safeQi = Math.min(qi, qs.length - 1);
  if (safeQi !== qi && safeQi >= 0) { setTimeout(() => setQi(safeQi), 0); }
  const cur = qs[safeQi];
  const last = safeQi === qs.length - 1;

  const ok = (() => {
    if (!cur) return false;
    const v = ans[cur.id];
    if (cur.type === "text") return v && v.trim().length > 0;
    if (cur.type === "single") return !!v;
    if (cur.type === "multi") return Array.isArray(v) && v.length > 0;
    return false;
  })();

  const [loadStage, setLoadStage] = useState(0);

  const callAPI = async (sys, usr) => {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514", max_tokens: 16000, system: sys,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        messages: [{ role: "user", content: usr }],
      }),
    });
    if (!r.ok) throw new Error(`API ${r.status}: ${(await r.text()).substring(0, 200)}`);
    const d = await r.json();
    const raw = (d.content||[]).filter(b=>b.type==="text"&&b.text).map(b=>b.text).join("\n");
    if (!raw.trim()) throw new Error("Empty response");
    let clean = raw.replace(/```json\s*/g,"").replace(/```\s*/g,"").trim();
    // Try direct parse
    try { return JSON.parse(clean); } catch(e1) {}
    // Try extracting JSON object
    const m = clean.match(/\{[\s\S]*\}/);
    if (m) { try { return JSON.parse(m[0]); } catch(e2) {} }
    // Try repairing truncated JSON — close open brackets/braces
    let repair = m ? m[0] : clean;
    // Remove trailing comma before repair
    repair = repair.replace(/,\s*$/, "");
    // Count open vs close braces/brackets
    const ob = (repair.match(/\{/g)||[]).length;
    const cb = (repair.match(/\}/g)||[]).length;
    const osb = (repair.match(/\[/g)||[]).length;
    const csb = (repair.match(/\]/g)||[]).length;
    // Remove any trailing incomplete string value
    repair = repair.replace(/,\s*"[^"]*"?\s*:?\s*"?[^"]*$/, "");
    repair = repair.replace(/,\s*$/, "");
    // Close arrays then objects
    for (let i = 0; i < osb - csb; i++) repair += "]";
    for (let i = 0; i < ob - cb; i++) repair += "}";
    try { return JSON.parse(repair); } catch(e3) {}
    // Last resort: try to extract at least partial data
    try {
      // Find the largest valid JSON substring
      for (let end = repair.length; end > 50; end--) {
        let sub = repair.substring(0, end);
        sub = sub.replace(/,\s*$/, "");
        const o2 = (sub.match(/\{/g)||[]).length;
        const c2 = (sub.match(/\}/g)||[]).length;
        const o3 = (sub.match(/\[/g)||[]).length;
        const c3 = (sub.match(/\]/g)||[]).length;
        for (let i = 0; i < o3 - c3; i++) sub += "]";
        for (let i = 0; i < o2 - c2; i++) sub += "}";
        try { return JSON.parse(sub); } catch(e) {}
      }
    } catch(e4) {}
    throw new Error("JSON parse failed after repair attempts");
  };

  const gen = useCallback(async () => {
    setPh("loading"); setLoadStage(0); setRpt(null);
    const pay = {};
    qs.forEach(q => { if (ans[q.id] !== undefined) pay[q.id] = ans[q.id]; });
    await saveResponse(pay);

    const sys = `You are an AI adoption analyst. Respond with ONLY valid JSON — no markdown fences, no preamble, no extra text. JSON must parse cleanly.`;
    const survey = JSON.stringify(pay, null, 2);
    const ind = ans.industry||"general";
    const rl = ans.role||"general";

    try {
      // ── CALL 1: Level + Peers + Stats ──
      setLoadStage(1);
      const p1 = await callAPI(sys, `SURVEY:\n${survey}\n\nSearch web for latest AI adoption stats for industry="${ind}", role="${rl}", India+global.\n\nReturn JSON:\n{"level":4,"levelName":"Practitioner","levelDesc":"2-3 sentences specific to their answers","percentile":72,"quickStats":[{"icon":"⚡","value":"Daily","label":"Usage Frequency","color":"#a78bfa"},{"icon":"🛠","value":"5","label":"Tools Used","color":"#34d399"},{"icon":"📈","value":"40%","label":"Productivity Gain","color":"#fbbf24"},{"icon":"🎯","value":"Top 28%","label":"vs Peers","color":"#c084fc"}],"peerGroup":"Their specific peer group","comparisons":[{"label":"AI Tool Adoption","you":85,"avg":45},{"label":"Usage Frequency","you":90,"avg":35},{"label":"Prompting Skill","you":70,"avg":25},{"label":"Workflow Integration","you":75,"avg":20},{"label":"Tool Diversity","you":80,"avg":30}],"peerInsight":"Real stat about peer group from web search."}\nRULES: you=0-100 based on answers, avg=real industry data from search. percentile=their rank. Reference ACTUAL answers. ONLY JSON.`);
      setRpt(p1); setPh("report"); setLoadStage(2);

      // ── CALL 2: Strengths + Blind Spots + Trends + Earning Power ──
      const p2 = await callAPI(sys, `SURVEY:\n${survey}\n\nSearch web for: 1) what top ${ind} professionals are doing with AI in 2025-2026, 2) salary data for ${rl} roles in ${ind} in India with and without AI skills, experience: ${pay.experience||"mid-level"}.\n\nReturn JSON:\n{"strengths":[{"title":"Title","detail":"Specific to their answers. 1-2 sentences."},{"title":"Title","detail":"Detail"},{"title":"Title","detail":"Detail"}],"blindSpots":[{"title":"Gap","detail":"What they're missing vs leaders. Direct."},{"title":"Gap","detail":"Detail"},{"title":"Gap","detail":"Detail"}],"trends":[{"icon":"🔥","title":"Trend","detail":"Real data from search."},{"icon":"🚀","title":"Trend","detail":"Detail"},{"icon":"💡","title":"Trend","detail":"Detail"}],"earningPower":{"headline":"One punchy line like 'AI skills could add ₹8-12L to your package'","salaryWithout":"₹XX-XX LPA","salaryWith":"₹XX-XX LPA","premium":"XX%","insights":[{"icon":"📍","text":"Location-specific salary insight in ₹ for their city/India"},{"icon":"📈","text":"How AI skills affect hike percentages during appraisals — real data in ₹"},{"icon":"🔄","text":"Job-switch premium for AI-skilled professionals in their industry — in ₹"},{"icon":"🌏","text":"How India compares to global salary premiums for AI skills"}]}}\nRULES: ALL salary figures MUST be in ₹ (Indian Rupees, LPA format). Reference their ACTUAL role, industry, experience level. Use real salary data from search. Strengths=what they do well. BlindSpots=honest gaps. Trends=real industry data. ONLY JSON.`);
      setRpt(prev => ({ ...prev, ...p2 })); setLoadStage(3);

      // ── CALL 3: Actions + Tools + Certifications + Learning Path ──
      const p3 = await callAPI(sys, `SURVEY:\n${survey}\nTheir level: ${p1.level}, stage: ${pay.ai_stage||"unknown"}, goal: ${pay.goal||"unknown"}, role: ${rl}, industry: ${ind}, experience: ${pay.experience||"mid-level"}\n\nSearch the web for: 1) best AI certifications for ${rl} in ${ind} in 2025-2026, 2) free and paid AI courses relevant to their role, 3) learning platforms with pricing in India.\n\nReturn JSON:\n{"actions":[{"action":"Action","detail":"How-to","timeframe":"Week 1"},{"action":"Action","detail":"How-to","timeframe":"Week 1"},{"action":"Action","detail":"How-to","timeframe":"Week 2"},{"action":"Action","detail":"How-to","timeframe":"Week 3"},{"action":"Action","detail":"How-to","timeframe":"Week 4"}],"tools":[{"name":"Tool","why":"Why relevant to them","free":true},{"name":"Tool","why":"Why","free":false},{"name":"Tool","why":"Why","free":true}],"funFact":"Surprising AI stat from web search relevant to their industry.","learningPath":{"headline":"A one-line motivator like 'From your current level to AI-fluent in 12 weeks'","steps":[{"order":1,"title":"Step name","what":"What to learn in 1 sentence","where":"Specific platform name","duration":"e.g. 2 weekends","cost":"Free or ₹X,XXX","difficulty":"Beginner/Intermediate/Advanced","unlocks":"What this enables — e.g. 'You can now automate reports with AI'"},{"order":2,"title":"Step 2","what":"What","where":"Platform","duration":"Duration","cost":"Cost in ₹","difficulty":"Level","unlocks":"What it enables"},{"order":3,"title":"Step 3","what":"What","where":"Platform","duration":"Duration","cost":"Cost in ₹","difficulty":"Level","unlocks":"What it enables"},{"order":4,"title":"Step 4","what":"What","where":"Platform","duration":"Duration","cost":"Cost in ₹","difficulty":"Level","unlocks":"What it enables"}]},"certifications":[{"name":"Certification name","provider":"Microsoft/Google/AWS/Coursera/etc","cost":"₹X,XXX or Free","timeToComplete":"e.g. 3-4 weekends","difficulty":"Beginner/Intermediate/Advanced","salaryImpact":"e.g. +₹3-5 LPA","whyThisOne":"1 sentence on why THIS cert matters for THEIR specific role and industry","resumePower":"High/Medium — how much recruiters care about this cert"},{"name":"Cert 2","provider":"Provider","cost":"₹ amount","timeToComplete":"Duration","difficulty":"Level","salaryImpact":"₹ impact","whyThisOne":"Why","resumePower":"Level"},{"name":"Cert 3","provider":"Provider","cost":"₹ amount","timeToComplete":"Duration","difficulty":"Level","salaryImpact":"₹ impact","whyThisOne":"Why","resumePower":"Level"},{"name":"Cert 4","provider":"Provider","cost":"₹ amount","timeToComplete":"Duration","difficulty":"Level","salaryImpact":"₹ impact","whyThisOne":"Why","resumePower":"Level"}]}\nRULES: ALL costs in ₹. Certifications must be REAL, currently available, and specifically relevant to their role+industry — not generic. Learning steps must be ORDERED from easiest to hardest. Duration in weekends not hours. salaryImpact in ₹ LPA. Search for real current pricing. ONLY JSON.`);
      setRpt(prev => ({ ...prev, ...p3 })); setLoadStage(4);

      // ── CALL 4: Career Intelligence — Live Jobs, Pathways, Promotions ──
      try {
        const p4 = await callAPI(sys, `Search the web for REAL current AI job openings and career data in India for: industry="${ind}", current role="${rl}", experience="${pay.experience||"mid-level"}".\n\nReturn JSON:\n{"careerPaths":[{"role":"AI-enhanced role title they could transition to","from":"Their current role type","salaryRange":"₹XX-XX LPA","demand":"High/Very High/Extreme","moveType":"Lateral/Upward/Pivot","skills":"2-3 key skills needed for this move"},{"role":"Second path","from":"Current","salaryRange":"₹XX-XX LPA","demand":"Level","moveType":"Type","skills":"Skills"},{"role":"Third path","from":"Current","salaryRange":"₹XX-XX LPA","demand":"Level","moveType":"Type","skills":"Skills"},{"role":"Fourth path","from":"Current","salaryRange":"₹XX-XX LPA","demand":"Level","moveType":"Type","skills":"Skills"}],"liveJobs":[{"title":"Actual job title found on web","company":"Real company name","location":"City","salary":"₹XX-XX LPA or as listed","source":"Naukri/LinkedIn/etc"},{"title":"Job 2","company":"Company","location":"City","salary":"Range","source":"Source"},{"title":"Job 3","company":"Company","location":"City","salary":"Range","source":"Source"},{"title":"Job 4","company":"Company","location":"City","salary":"Range","source":"Source"},{"title":"Job 5","company":"Company","location":"City","salary":"Range","source":"Source"}],"promotionInsight":{"title":"How AI accelerates promotions for their role","detail":"2-3 sentences with real data about how AI-skilled people in their industry get promoted faster. Include timeframes and % data if available.","avgTimeWithout":"X years to next level without AI skills","avgTimeWith":"X years with AI skills"},"marketPulse":"One line real-time market insight like 'There are 12,000+ AI-related roles open in India right now on Naukri alone'"}\nRULES: ALL salary in ₹ LPA. Search for REAL job postings on Naukri, LinkedIn, Indeed India. Career paths must be realistic for their current role and experience. ONLY JSON.`);
        setRpt(prev => ({ ...prev, ...p4 }));
      } catch(e4) { console.warn("Call 4 (career) failed:", e4); }

    } catch (e) {
      console.error(e);
      // If we already have partial data, show what we have
      if (rpt && rpt.level) { setPh("report"); }
      else { setErr(e.message); setPh("error"); }
    }
  }, [ans, qs]);

  return (
    <>
      <style>{CSS}</style>
      {ph==="intro" && <Intro onStart={()=>setPh("survey")} onHeaderTap={handleHeaderTap} respCount={respCount}/>}
      {ph==="survey" && cur && (
        <Q q={cur} ans={ans[cur.id]} total={qs.length} idx={safeQi}
          first={safeQi===0} last={last} ok={ok}
          onAns={v=>setAns(p=>({...p,[cur.id]:v}))}
          onNext={()=>last?gen():setQi(i=>i+1)}
          onBack={()=>setQi(i=>Math.max(0,i-1))}
          onHeaderTap={handleHeaderTap}
        />
      )}
      {ph==="loading" && <Loading name={ans.name} stage={loadStage}/>}
      {ph==="error" && <Err msg={err} onRetry={gen}/>}
      {ph==="report" && <Rpt data={rpt} name={ans.name} answers={ans}/>}
    </>
  );
}
