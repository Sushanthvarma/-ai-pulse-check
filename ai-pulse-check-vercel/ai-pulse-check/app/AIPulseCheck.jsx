"use client";
import { useState, useCallback, useEffect } from "react";

// ─── DYNAMIC QUESTION ENGINE (Smart Adaptive) ───
const buildQuestions = (answers) => {
  const qs = [];
  const roleArr = Array.isArray(answers.role) ? answers.role : (answers.role ? [answers.role] : []);
  const r = roleArr.join(" | ");
  const stage = answers.ai_stage || "";
  const isNon = stage === "Haven't started";
  const isExplore = stage === "Just exploring";
  const isAdv = ["Regular user","Power user","Building with AI"].includes(stage);
  const isBuilder = stage === "Building with AI";

  // ══════ SECTION 1: PROFILE ══════
  qs.push({
    id: "name", section: "Your Profile", sn: 1, st: 4, icon: "01",
    type: "text", q: "What should we call you?", sub: "First name is fine", placeholder: "e.g. Sushanth",
  });
  qs.push({
    id: "role", section: "Your Profile", sn: 1, st: 4, icon: "02",
    type: "multi", q: "Which best describes your current role?", sub: "Select all that apply",
    opts: [
      "Software Engineer / Developer", "Data / Analytics / BI Professional",
      "Product / Project Manager", "Business Analyst / Operations",
      "Designer / Creative Professional", "Leadership / Senior Management",
      "Student / Early Career", "Other",
    ],
  });
  qs.push({
    id: "industry", section: "Your Profile", sn: 1, st: 4, icon: "03",
    type: "single", q: "Your industry?", sub: "Helps benchmark against the right peer group",
    opts: [
      "Banking & Financial Services", "IT Services / Consulting / SaaS",
      "Healthcare / Pharma", "E-commerce / Retail", "Manufacturing / Engineering",
      "Education / EdTech", "Government / Public Sector", "Media / Entertainment", "Other",
    ],
  });
  qs.push({
    id: "experience", section: "Your Profile", sn: 1, st: 4, icon: "04",
    type: "single", q: "Years of professional experience?",
    opts: ["0–2 years", "3–5 years", "6–10 years", "11–15 years", "16+ years"],
  });
  qs.push({
    id: "location", section: "Your Profile", sn: 1, st: 4, icon: "05",
    type: "single", q: "Where are you based?", sub: "Helps compare AI adoption across regions — skip if you prefer",
    opts: [
      "Bangalore / Hyderabad", "Mumbai / Pune", "Delhi NCR / Noida / Gurgaon",
      "Chennai / Coimbatore", "Kolkata / Eastern India", "Other Indian City",
      "United States", "Europe", "Middle East / Gulf", "Southeast Asia",
      "Other International", "Prefer not to say",
    ],
  });

  // ══════ SECTION 2: AI DEEP DIVE ══════
  qs.push({
    id: "ai_stage", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
    type: "single", q: "Where are you on your AI journey?", sub: "Be honest — this shapes your entire report",
    opts: [
      { label: "Haven't started", desc: "I know AI exists but haven't really used any tools" },
      { label: "Just exploring", desc: "Tried a few tools casually, nothing regular" },
      { label: "Regular user", desc: "I use AI tools multiple times a week for real work" },
      { label: "Power user", desc: "AI is embedded in my daily workflow — I can't work without it" },
      { label: "Building with AI", desc: "I use APIs, build automations, or create AI-powered tools" },
    ],
  });

  // ── SMART ADAPTIVE QUESTIONS (role × stage) ──
  if (stage) {
    // ── Developers ──
    if (r.includes("Engineer") || r.includes("Developer")) {
      if (isNon || isExplore) {
        qs.push({
          id: "dev_pain", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
          type: "multi", q: "Which coding tasks eat up most of your time?",
          sub: "Select all that apply — we'll show you how AI can help",
          opts: ["Debugging & fixing bugs", "Writing boilerplate / repetitive code", "Code reviews", "Writing tests", "Documentation", "Understanding legacy code"],
        });
        qs.push({
          id: "dev_concern", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
          type: "single", q: "What's your hesitation about AI in coding?",
          opts: [
            { label: "Code quality worries", desc: "AI might introduce bugs" },
            { label: "Learning curve", desc: "Don't know how to use it effectively" },
            { label: "Company restrictions", desc: "Not allowed or no budget" },
            { label: "No hesitation", desc: "Just haven't gotten around to it" },
          ],
        });
      } else {
        qs.push({
          id: "dev_workflow", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
          type: "multi", q: "How does AI fit into your dev workflow?",
          sub: "Select everything you do — this personalises your report",
          opts: isBuilder
            ? ["IDE copilot always on", "Chat for architecture", "AI-generated tests", "AI in CI/CD", "Custom AI dev tools", "AI code reviews", "Agentic coding", "Fine-tuned models"]
            : ["IDE copilot (Copilot/Cursor)", "Chat for debugging", "AI-generated tests", "Code explanation / learning", "Documentation writing", "SQL / query generation", "Refactoring with AI"],
        });
        qs.push({
          id: "dev_trust", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
          type: "single", q: "How much AI-generated code ships to production?",
          opts: [
            { label: "Under 10%", desc: "I rewrite most of it" },
            { label: "10–30%", desc: "Good starting points that I refine" },
            { label: "30–60%", desc: "AI does the heavy lifting, I review" },
            { label: "Over 60%", desc: "AI writes, I direct" },
          ],
        });
      }
    }
    // ── Data / Analytics ──
    else if (r.includes("Data") || r.includes("Analytics")) {
      if (isNon || isExplore) {
        qs.push({
          id: "data_pain", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
          type: "multi", q: "Which data tasks frustrate you the most?",
          sub: "Select all that apply — AI is revolutionising each of these differently",
          opts: ["Cleaning & preparing data", "Writing SQL queries", "Building dashboards", "Finding insights in data", "Explaining findings to stakeholders"],
        });
        qs.push({
          id: "data_aware", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
          type: "single", q: "Have colleagues used AI for data work?",
          opts: ["Yes — they're much faster now", "Yes but mixed results", "No one on my team", "I'm not sure"],
        });
      } else {
        qs.push({
          id: "data_tasks", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
          type: "multi", q: "Which data tasks do you use AI for?",
          sub: "Select all — we'll benchmark your usage",
          opts: ["SQL generation", "Data cleaning / wrangling", "Exploratory analysis", "Dashboard creation", "Statistical modelling", "Report writing", "Data storytelling", "ETL pipeline design"],
        });
        qs.push({
          id: "data_validate", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
          type: "single", q: "Do you validate AI-generated analysis?",
          opts: [
            { label: "Always cross-check", desc: "Never trust AI numbers blindly" },
            { label: "Spot-check key figures", desc: "Quick sanity checks" },
            { label: "Trust for routine tasks", desc: "Only deep-check novel analysis" },
            { label: "Ship as-is", desc: "AI is accurate enough" },
          ],
        });
      }
    }
    // ── Product / Project Manager ──
    else if (r.includes("Product") || r.includes("Project")) {
      qs.push({
        id: "pm_tasks", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
        type: "multi", q: isNon ? "Which PM tasks eat up your time?" : "Where does AI help your PM work?",
        sub: isNon ? "These are the first things AI can accelerate" : "Select all that apply",
        opts: isNon
          ? ["Writing PRDs / specs", "Sprint planning", "Stakeholder updates", "User research synthesis", "Competitor analysis", "Meeting follow-ups"]
          : ["Writing PRDs / specs", "User story generation", "Sprint summaries", "Customer feedback analysis", "Competitor research", "Roadmap prioritisation", "Meeting notes / action items"],
      });
      qs.push({
        id: "pm_team", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
        type: "single", q: "How does your team feel about AI in product work?",
        opts: ["Team is enthusiastic", "Mixed — some love it, some sceptical", "Management is pushing it", "No one really talks about it", "We're building AI features ourselves"],
      });
    }
    // ── Leadership ──
    else if (r.includes("Leadership") || r.includes("Management")) {
      qs.push({
        id: "lead_adoption", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
        type: "single", q: "What % of your team actively uses AI tools?",
        opts: [
          { label: "Under 10%", desc: "AI hasn't really caught on" },
          { label: "10–30%", desc: "Early adopters are using it" },
          { label: "30–60%", desc: "Becoming mainstream" },
          { label: "Over 60%", desc: "AI is embedded in team culture" },
          { label: "I don't know", desc: "Haven't tracked this" },
        ],
      });
      qs.push({
        id: "lead_strategy", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
        type: "single", q: "Does your organisation have an AI strategy?",
        opts: ["No formal strategy", "Exploring — discussions happening", "Active pilot programs", "Company-wide AI initiative", "I'm building the strategy"],
      });
    }
    // ── Designer ──
    else if (r.includes("Designer") || r.includes("Creative")) {
      qs.push({
        id: "design_tasks", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
        type: "multi", q: isNon ? "Which design tasks take you longest?" : "Which design tasks do you use AI for?",
        sub: isNon ? "AI is changing each of these rapidly" : "Select all that apply",
        opts: isNon
          ? ["Concept exploration", "Iterating on designs", "Creating variations", "Prototyping", "Design-to-dev handoff", "Content / copy writing"]
          : ["Image / visual generation", "UI concept mockups", "Copy / content writing", "Design system work", "Rapid prototyping", "Brand asset variations", "Photo editing / enhancement"],
      });
      qs.push({
        id: "design_impact", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
        type: "single", q: isNon ? "What would make you try AI for design?" : "How has AI changed your design speed?",
        opts: isNon
          ? ["Seeing impressive examples", "A tool that's easy to start", "Colleague recommendation", "Client / manager asking for it", "Nothing — I prefer manual work"]
          : [
              { label: "2x faster or more", desc: "Game-changer for exploration" },
              { label: "Noticeably faster", desc: "Saves hours each week" },
              { label: "About the same", desc: "Still learning to use it well" },
              { label: "Slower actually", desc: "More time fixing AI output" },
            ],
      });
    }
    // ── Student ──
    else if (r.includes("Student") || r.includes("Early Career")) {
      qs.push({
        id: "student_ai", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
        type: "single", q: "How is AI used in your education?",
        opts: [
          { label: "Encouraged by professors", desc: "AI tools are part of coursework" },
          { label: "Some allow, some don't", desc: "Depends on the professor" },
          { label: "Mostly prohibited", desc: "Seen as cheating" },
          { label: "No mention of AI", desc: "Courses haven't caught up" },
          { label: "I use it regardless", desc: "It's too useful to ignore" },
        ],
      });
      qs.push({
        id: "student_projects", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
        type: "single", q: "Have you built anything using AI tools?",
        opts: [
          { label: "Yes — multiple projects", desc: "Apps, content, automations" },
          { label: "One project or experiment", desc: "Dipped my toes in" },
          { label: "Just chatting / learning", desc: "Using AI to study" },
          { label: "Not yet but want to", desc: "Looking for ideas" },
        ],
      });
    }
    // ── Business Analyst / Operations / Other ──
    else {
      if (isNon || isExplore) {
        qs.push({
          id: "work_pain", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
          type: "multi", q: "Which work tasks drain the most of your energy?",
          sub: "Select all that apply — AI can likely transform these",
          opts: ["Report writing / documentation", "Email & communication", "Data analysis", "Research & information gathering", "Meeting prep & follow-ups", "Process documentation"],
        });
        qs.push({
          id: "ai_trigger", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
          type: "multi", q: "What would convince you to try AI?",
          sub: "Select all that apply",
          opts: ["A colleague showing me live", "Solving a specific problem I have", "A free easy-to-follow course", "Seeing clear time savings", "My manager asking me to"],
        });
      } else {
        qs.push({
          id: "work_ai_use", section: "AI Deep Dive", sn: 2, st: 4, icon: "06",
          type: "multi", q: "What do you use AI for at work?",
          sub: "Select all that apply",
          opts: ["Writing emails / reports", "Data analysis", "Research", "Presentations / decks", "Process documentation", "Meeting summaries", "Task automation", "Decision support"],
        });
        qs.push({
          id: "ai_limit", section: "AI Deep Dive", sn: 2, st: 4, icon: "07",
          type: "single", q: "What's the biggest AI limitation you've hit?",
          opts: [
            { label: "Accuracy / hallucinations", desc: "Can't fully trust the output" },
            { label: "Can't access company data", desc: "Most useful info is internal" },
            { label: "Output needs heavy editing", desc: "Takes time to fix AI's work" },
            { label: "Company won't pay for premium", desc: "Free tiers are limiting" },
            { label: "Honestly, none yet", desc: "It's been great" },
          ],
        });
      }
    }
  }

  // ══════ SECTION 3: DEEPER INSIGHTS ══════
  qs.push({
    id: "ai_impact", section: "Deeper Insights", sn: 3, st: 4, icon: "08",
    type: "single", q: "How has AI changed the quality of your work output?",
    sub: "Think about the last 3 months specifically",
    opts: [
      { label: "Significantly better", desc: "I produce higher-quality work in less time" },
      { label: "Somewhat better", desc: "Noticeable improvement in some areas" },
      { label: "About the same", desc: "Faster maybe, but same quality" },
      { label: "Haven't used it enough to tell", desc: "Still too early" },
      { label: "It's made things worse", desc: "More time fixing AI mistakes" },
    ],
  });
  qs.push({
    id: "ai_decision", section: "Deeper Insights", sn: 3, st: 4, icon: "09",
    type: "single", q: "When AI gives you an answer, how do you decide if it's right?",
    sub: "This reveals your critical thinking approach with AI",
    opts: [
      { label: "I verify everything independently", desc: "Cross-check with other sources before using" },
      { label: "I spot-check the important parts", desc: "Verify key claims, trust the rest" },
      { label: "I rely on my domain expertise", desc: "I can tell when something feels off" },
      { label: "I mostly trust it", desc: "AI is usually accurate enough" },
      { label: "I'm not sure how to evaluate it", desc: "Hard to know what's right" },
    ],
  });
  qs.push({
    id: "ai_collab", section: "Deeper Insights", sn: 3, st: 4, icon: "10",
    type: "single", q: "How do you handle AI in team settings?",
    sub: "Your approach to sharing AI knowledge matters",
    opts: [
      { label: "I teach others how to use it", desc: "I'm the go-to AI person on my team" },
      { label: "We share prompts & workflows", desc: "The team collaborates on AI usage" },
      { label: "I use it privately", desc: "Don't really discuss it with colleagues" },
      { label: "My team discourages it", desc: "AI usage isn't welcomed" },
      { label: "No one on my team uses AI", desc: "I'd be the first adopter" },
    ],
  });
  qs.push({
    id: "ai_ethics", section: "Deeper Insights", sn: 3, st: 4, icon: "11",
    type: "multi", q: "What are your biggest ethical concerns about AI at work?",
    sub: "Select all that concern you — understanding risks is a sign of maturity",
    opts: [
      { label: "Bias in AI outputs", desc: "AI could reinforce or amplify unfair biases" },
      { label: "Job displacement", desc: "AI might make certain roles obsolete" },
      { label: "Data privacy & security", desc: "Sensitive data going into AI models" },
      { label: "Over-reliance & skill atrophy", desc: "We'll forget how to do things ourselves" },
      { label: "Intellectual property", desc: "Who owns AI-generated work?" },
      { label: "I haven't thought much about this", desc: "Not a concern for me yet" },
    ],
  });

  // ══════ SECTION 4: YOUR DIRECTION ══════
  qs.push({
    id: "biggest_barrier", section: "Your Direction", sn: 4, st: 4, icon: "12",
    type: "multi", q: "What's holding you back from AI?", sub: "Select all that apply",
    opts: ["Don't know where to start", "No time to learn", "Company policy / restrictions", "Data privacy concerns", "Too expensive", "Output quality isn't there yet", "Work doesn't really need AI", "Nothing — I'm all in"],
  });
  qs.push({
    id: "goal", section: "Your Direction", sn: 4, st: 4, icon: "13",
    type: "multi", q: "Your AI goals for the next 6 months?", sub: "Select all that excite you",
    opts: [
      "Understand the basics and start using AI", "Build a daily AI habit",
      "Master advanced prompting and workflows", "Build AI-powered tools",
      "Become the AI champion in my team", "Launch an AI product / project",
    ],
  });
  qs.push({
    id: "learning_style", section: "Your Direction", sn: 4, st: 4, icon: "14",
    type: "multi", q: "How do you prefer to learn new tech skills?",
    sub: "Select all that apply — we'll tailor your recommendations",
    opts: [
      { label: "Hands-on projects", desc: "Build something real to learn" },
      { label: "Structured courses", desc: "Follow a curriculum step-by-step" },
      { label: "YouTube / free content", desc: "Self-paced from free resources" },
      { label: "Peer learning", desc: "Learn with or from colleagues" },
      { label: "Official certifications", desc: "I want a credential to show for it" },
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
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter','Outfit',system-ui,-apple-system,sans-serif;background:${T.bg};color:${T.tx};min-height:100vh;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
.sr{font-family:'Instrument Serif',Georgia,serif}
.mn{font-family:'JetBrains Mono','SF Mono',monospace}
::selection{background:${T.acc};color:#fff}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:${T.bdr};border-radius:2px}
@keyframes u{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes uScale{from{opacity:0;transform:translateY(12px) scale(0.98)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes sp{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:0.4}50%{opacity:1}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes glow{0%,100%{box-shadow:0 0 20px ${T.acc}15,0 0 60px ${T.acc}05}50%{box-shadow:0 0 30px ${T.acc}20,0 0 80px ${T.acc}08}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes borderGlow{0%,100%{border-color:${T.acc}20}50%{border-color:${T.acc}45}}
@keyframes gradientShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
button{-webkit-tap-highlight-color:transparent}
.glass{backdrop-filter:blur(16px) saturate(180%);-webkit-backdrop-filter:blur(16px) saturate(180%)}
.shimmer-text{background:linear-gradient(90deg,${T.accL},#c084fc,${T.accL});background-size:200%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shimmer 3s ease-in-out infinite}
.noise::before{content:"";position:absolute;inset:0;opacity:0.03;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");pointer-events:none;border-radius:inherit}
`;

const grad = `linear-gradient(135deg, ${T.acc}, #9333ea)`;

// ─── BRANDING ───
const BRAND = {
  name: "Sushanth Varma",
  first: "Sushanth",
  linkedin: "https://www.linkedin.com/in/sushanthvarmasl",
  tagline: "AI Pulse Check",
  sub: "by Sushanth Varma",
};

// ─── BRAND FOOTER (reusable) ───
function BrandBadge({ style={}, size="md" }) {
  const sm = size === "sm";
  return (
    <a href={BRAND.linkedin} target="_blank" rel="noopener noreferrer"
      style={{ display:"inline-flex",alignItems:"center",gap:sm?8:10,textDecoration:"none",
        padding:sm?"8px 14px":"10px 18px",
        background:`linear-gradient(135deg,${T.sf},${T.card})`,
        border:`1px solid ${T.bdr}`,borderRadius:sm?10:12,transition:"all 0.25s",...style }}
      onMouseEnter={e=>{e.currentTarget.style.borderColor=T.acc;e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow=`0 4px 20px ${T.acc}12`}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor=T.bdr;e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none"}}
    >
      <div style={{ width:sm?28:32,height:sm?28:32,borderRadius:sm?8:9,background:grad,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
        <svg width={sm?12:14} height={sm?12:14} viewBox="0 0 24 24" fill="#fff"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
      </div>
      <div>
        <div style={{ fontSize:sm?9:10,color:T.txD,letterSpacing:0.8,lineHeight:1,fontWeight:500 }}>Built by</div>
        <div style={{ fontSize:sm?13:14,fontWeight:600,color:T.tx,lineHeight:1.3 }}>{BRAND.name}</div>
      </div>
    </a>
  );
}

// ─── TOP NAV BAR (reusable) ───
function TopBar({ onTap, right, minimal }) {
  return (
    <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:minimal?"8px 0":"12px 0",marginBottom:minimal?0:8 }}>
      <div onClick={onTap} style={{ display:"flex",alignItems:"center",gap:8,cursor:onTap?"pointer":"default",userSelect:"none" }}>
        <div style={{ width:24,height:24,borderRadius:7,background:grad,display:"flex",alignItems:"center",justifyContent:"center" }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
        <span className="mn" style={{ fontSize:10,color:T.txD,letterSpacing:1.5,fontWeight:500 }}>AI PULSE CHECK</span>
      </div>
      {right}
    </div>
  );
}

// ─── SAFE RENDERING HELPERS (prevents React error #300) ───
const S = v => {
  if (v == null) return "";
  if (typeof v === "string" || typeof v === "number") return v;
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (typeof v === "object") {
    const s = v.text || v.label || v.title || v.value || v.name;
    if (typeof s === "string") return s;
    const first = Object.values(v).find(x => typeof x === "string");
    return first || "";
  }
  return String(v);
};

function sanitizeReport(obj) {
  if (obj == null) return obj;
  if (typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeReport);
  const containers = new Set(["quickStats","comparisons","strengths","blindSpots","trends",
    "actions","tools","learningPath","certifications","careerPaths","liveJobs",
    "promotionInsight","earningPower","insights","steps","topBlindSpot","topAction","recommendedCert"]);
  const result = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v == null) { result[k] = ""; continue; }
    if (Array.isArray(v)) { result[k] = v.map(sanitizeReport); continue; }
    if (typeof v === "object") {
      if (containers.has(k)) { result[k] = sanitizeReport(v); }
      else { result[k] = S(v); }
      continue;
    }
    result[k] = v;
  }
  return result;
}

// ─── COMPONENTS ───

function Intro({ onStart, onHeaderTap, respCount }) {
  return (
    <div className="noise" style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"24px 20px",position:"relative",overflow:"hidden" }}>
      {/* Ambient gradients */}
      <div style={{ position:"absolute",top:"-20%",right:"-10%",width:500,height:500,borderRadius:"50%",background:`radial-gradient(circle,${T.acc}18 0%,transparent 60%)`,pointerEvents:"none",filter:"blur(100px)",animation:"float 12s ease-in-out infinite" }}/>
      <div style={{ position:"absolute",bottom:"-15%",left:"-10%",width:400,height:400,borderRadius:"50%",background:`radial-gradient(circle,${T.em}10 0%,transparent 60%)`,pointerEvents:"none",filter:"blur(100px)",animation:"float 15s ease-in-out infinite reverse" }}/>

      <div style={{ position:"relative",zIndex:1,maxWidth:520,width:"100%",animation:"uScale 0.7s cubic-bezier(0.16,1,0.3,1)" }}>
        {/* Top bar with logo + badge */}
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:48 }}>
          <div onClick={onHeaderTap} style={{ display:"flex",alignItems:"center",gap:8,cursor:"pointer",userSelect:"none" }}>
            <div style={{ width:28,height:28,borderRadius:8,background:grad,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="mn" style={{ fontSize:10,color:T.txD,letterSpacing:1.5,fontWeight:500 }}>PULSE CHECK</span>
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:6,padding:"5px 12px",background:`${T.em}08`,border:`1px solid ${T.em}18`,borderRadius:100 }}>
            <div style={{ width:5,height:5,borderRadius:"50%",background:T.em,animation:"pulse 2s ease-in-out infinite" }}/>
            <span className="mn" style={{ fontSize:9,color:T.em,letterSpacing:1,fontWeight:500 }}>LIVE</span>
            {typeof respCount === "number" && respCount > 0 && <span className="mn" style={{ fontSize:9,color:T.em }}>{respCount}+</span>}
          </div>
        </div>

        {/* Hero */}
        <div style={{ marginBottom:40 }}>
          <h1 className="sr" style={{ fontSize:"clamp(44px,9vw,64px)",lineHeight:1.0,fontWeight:400,marginBottom:20,fontStyle:"italic",letterSpacing:"-0.03em" }}>
            How AI-Ready<br/>Are <span className="shimmer-text" style={{ fontStyle:"normal" }}>You</span>?
          </h1>
          <p style={{ fontSize:16,color:T.tx2,lineHeight:1.75,maxWidth:420 }}>
            Take this adaptive assessment. Get benchmarked against <span style={{ color:T.em,fontWeight:500 }}>real industry data</span>. Receive a personalised AI maturity scorecard with actionable insights.
          </p>
        </div>

        {/* Feature row */}
        <div style={{ display:"flex",gap:1,marginBottom:40,background:T.bdr,borderRadius:14,overflow:"hidden",border:`1px solid ${T.bdr}` }}>
          {[
            {n:"3 min",l:"Assessment"},
            {n:"Adaptive",l:"Questions"},
            {n:"Live",l:"Benchmarks"},
          ].map((i,idx)=>(
            <div key={i.n} style={{ flex:1,padding:"14px 12px",background:T.sf,textAlign:"center" }}>
              <div style={{ fontSize:17,fontWeight:700,color:T.tx,letterSpacing:"-0.02em" }}>{i.n}</div>
              <div style={{ fontSize:10,color:T.txD,letterSpacing:0.5,marginTop:2,textTransform:"uppercase" }}>{i.l}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button onClick={onStart} style={{ width:"100%",padding:"18px 32px",background:grad,border:"none",borderRadius:14,color:"#fff",fontSize:16,fontWeight:600,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 8px 32px ${T.accG}`,transition:"all 0.3s cubic-bezier(0.16,1,0.3,1)",display:"flex",alignItems:"center",justifyContent:"center",gap:10,letterSpacing:"0.01em",position:"relative",overflow:"hidden" }}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 14px 44px ${T.accG}`}}
          onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow=`0 8px 32px ${T.accG}`}}
        >Begin Assessment <span style={{fontSize:18}}>→</span></button>

        <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:16,marginTop:14 }}>
          <span style={{ fontSize:12,color:T.txD,display:"flex",alignItems:"center",gap:4 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={T.txD} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Private & anonymous
          </span>
          <span style={{ color:T.bdr }}>|</span>
          <button onClick={async () => {
            const sd = { title: "AI Pulse Check — by Sushanth Varma", text: `How AI-ready are you? Take this 3-min assessment by ${BRAND.name} and get your personalised AI maturity report!`, url: typeof window !== "undefined" ? window.location.href : "" };
            if (typeof navigator !== "undefined" && navigator.share) { try { await navigator.share(sd); return; } catch {} }
            try { await navigator.clipboard.writeText(sd.text + " " + sd.url); alert("Link copied!"); } catch { prompt("Copy this link to share:", sd.url); }
          }} className="no-print" style={{ padding:0,background:"none",border:"none",color:T.txD,fontSize:12,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:4,transition:"color 0.2s" }}
            onMouseEnter={e=>e.currentTarget.style.color=T.tx}
            onMouseLeave={e=>e.currentTarget.style.color=T.txD}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
            Share
          </button>
        </div>

        {/* Creator branding */}
        <div style={{ marginTop:48,paddingTop:20,borderTop:`1px solid ${T.bdr}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12 }}>
          <BrandBadge />
          <span className="mn" style={{ fontSize:9,color:T.txD,letterSpacing:1 }}>V2.0 — MARCH 2026</span>
        </div>
      </div>
    </div>
  );
}

function Q({ q, ans, onAns, onNext, onBack, ok, first, last, total, idx, onHeaderTap }) {
  const opts = q.opts || [];
  const pct = ((idx+1)/total)*100;
  return (
    <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",maxWidth:580,margin:"0 auto",padding:"16px 20px",position:"relative" }}>
      {/* Top bar */}
      <TopBar onTap={onHeaderTap} right={
        <span className="mn" style={{ fontSize:10,color:T.tx2,background:T.sf,padding:"4px 10px",borderRadius:8,border:`1px solid ${T.bdr}` }}>{idx+1}<span style={{color:T.txD}}> / {total}</span></span>
      } />

      {/* Progress */}
      <div style={{ height:2,background:T.bdr,borderRadius:1,marginBottom:4,overflow:"hidden" }}>
        <div style={{ height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${T.acc},${T.accL})`,transition:"width 0.5s cubic-bezier(0.4,0,0.2,1)",borderRadius:1 }}/>
      </div>

      {/* Section */}
      <div style={{ display:"flex",alignItems:"center",gap:8,marginTop:20,marginBottom:8 }}>
        <span className="mn" style={{ fontSize:9,color:T.accL,letterSpacing:1.5,fontWeight:500,padding:"3px 10px",background:`${T.acc}08`,borderRadius:6 }}>{q.sn} of {q.st}</span>
        <span style={{ fontSize:12,color:T.txD,fontWeight:500 }}>{q.section}</span>
      </div>

      {/* Question body */}
      <div key={q.id} style={{ flex:1,animation:"u 0.3s cubic-bezier(0.16,1,0.3,1)",paddingTop:8 }}>
        <h2 style={{ fontSize:"clamp(21px,5vw,25px)",fontWeight:600,lineHeight:1.35,marginBottom:q.sub?8:24,letterSpacing:"-0.02em",color:T.tx }}>{q.q}</h2>
        {q.sub && <p style={{ fontSize:13,color:T.txD,marginBottom:24,lineHeight:1.55 }}>{q.sub}</p>}

        {q.type==="text" && (
          <input type="text" value={ans||""} onChange={e=>onAns(e.target.value)} placeholder={q.placeholder||""} autoFocus
            onKeyDown={e=>e.key==="Enter"&&ok&&onNext()}
            style={{ width:"100%",padding:"16px 20px",background:T.sf,border:`1.5px solid ${T.bdr}`,borderRadius:12,color:T.tx,fontSize:18,fontFamily:"inherit",outline:"none",transition:"all 0.2s",fontWeight:500 }}
            onFocus={e=>{e.target.style.borderColor=T.acc;e.target.style.boxShadow=`0 0 0 3px ${T.acc}15`}}
            onBlur={e=>{e.target.style.borderColor=T.bdr;e.target.style.boxShadow="none"}}/>
        )}

        {q.type==="single" && (
          <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
            {opts.map((o,i)=>{
              const lb=typeof o==="string"?o:o.label, ds=typeof o==="object"?o.desc:null, sel=ans===lb;
              return (
                <button key={lb} onClick={()=>onAns(lb)} style={{
                  width:"100%",textAlign:"left",padding:ds?"14px 16px":"12px 16px",
                  background:sel?`${T.acc}08`:T.sf,
                  border:`1.5px solid ${sel?T.acc:T.bdr}`,
                  borderRadius:12,cursor:"pointer",transition:"all 0.15s ease",fontFamily:"inherit",
                  animation:`u 0.25s ease ${i*0.03}s both`,
                }}
                  onMouseEnter={e=>{if(!sel)e.currentTarget.style.borderColor=`${T.txD}60`}}
                  onMouseLeave={e=>{if(!sel)e.currentTarget.style.borderColor=T.bdr}}
                >
                  <div style={{ display:"flex",alignItems:"flex-start",gap:12 }}>
                    <div style={{ width:20,height:20,borderRadius:"50%",flexShrink:0,marginTop:2,border:`2px solid ${sel?T.acc:T.txD}`,background:sel?T.acc:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s" }}>
                      {sel && <div style={{ width:6,height:6,borderRadius:"50%",background:"#fff" }}/>}
                    </div>
                    <div>
                      <div style={{ fontSize:14,color:sel?T.tx:T.tx2,fontWeight:sel?500:400 }}>{lb}</div>
                      {ds && <div style={{ fontSize:12,color:T.txD,marginTop:2,lineHeight:1.45 }}>{ds}</div>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {q.type==="multi" && (
          <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
            {opts.map((o,i)=>{
              const lb=typeof o==="string"?o:o.label;
              const sel=(ans||[]).includes(lb);
              return (
                <button key={lb}
                  onClick={()=>{const c=ans||[];onAns(sel?c.filter(x=>x!==lb):[...c,lb])}}
                  style={{
                    width:"100%",textAlign:"left",padding:"12px 16px",
                    background:sel?`${T.acc}08`:T.sf,
                    border:`1.5px solid ${sel?T.acc:T.bdr}`,
                    borderRadius:12,cursor:"pointer",transition:"all 0.15s ease",fontFamily:"inherit",
                    animation:`u 0.25s ease ${i*0.03}s both`,
                  }}
                  onMouseEnter={e=>{if(!sel)e.currentTarget.style.borderColor=`${T.txD}60`}}
                  onMouseLeave={e=>{if(!sel)e.currentTarget.style.borderColor=T.bdr}}
                >
                  <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                    <div style={{
                      width:20,height:20,borderRadius:6,flexShrink:0,
                      border:`2px solid ${sel?T.acc:T.txD}`,background:sel?T.acc:"transparent",
                      display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s",
                      fontSize:11,color:"#fff",fontWeight:700,
                    }}>{sel&&"✓"}</div>
                    <span style={{ fontSize:14,color:sel?T.tx:T.tx2 }}>{lb}</span>
                  </div>
                </button>
              );
            })}
            <span className="mn" style={{ fontSize:10,color:T.txD,marginTop:4,paddingLeft:34 }}>{(ans||[]).length} selected</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display:"flex",gap:8,paddingBottom:24,paddingTop:16 }}>
        {!first && (
          <button onClick={onBack} style={{ padding:"12px 20px",background:"transparent",border:`1px solid ${T.bdr}`,borderRadius:10,color:T.tx2,fontSize:14,cursor:"pointer",fontFamily:"inherit",transition:"all 0.15s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.txD}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.bdr}}
          >←</button>
        )}
        <button onClick={onNext} disabled={!ok} style={{
          flex:1,padding:"14px 20px",background:ok?grad:T.sf,border:ok?"none":`1px solid ${T.bdr}`,
          borderRadius:10,color:ok?"#fff":T.txD,fontSize:14,fontWeight:600,
          cursor:ok?"pointer":"not-allowed",fontFamily:"inherit",
          transition:"all 0.2s",boxShadow:ok?`0 4px 16px ${T.accG}`:"none",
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
  ];

  const stages = [
    { label:"Analysing your answers", icon:"🔍", done: stage>=1 },
    { label:"Building your personalised scorecard", icon:"✨", done: stage>=2 },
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
      {/* Ambient orbs */}
      <div style={{ position:"absolute",top:"15%",left:"50%",transform:"translateX(-50%)",width:400,height:400,borderRadius:"50%",background:`radial-gradient(circle,${T.accG},transparent)`,filter:"blur(100px)",animation:"pulse 3s ease-in-out infinite",pointerEvents:"none" }}/>
      <div style={{ position:"absolute",bottom:"10%",right:"20%",width:200,height:200,borderRadius:"50%",background:`radial-gradient(circle,rgba(52,211,153,0.1),transparent)`,filter:"blur(60px)",pointerEvents:"none" }}/>
      {/* Grid pattern */}
      <div style={{ position:"absolute",inset:0,backgroundImage:`radial-gradient(${T.bdr}30 1px,transparent 1px)`,backgroundSize:"40px 40px",pointerEvents:"none",opacity:0.3 }}/>

      <div style={{ position:"relative",zIndex:1,maxWidth:460,width:"100%",textAlign:"center" }}>
        {/* Spinner */}
        <div style={{ width:72,height:72,margin:"0 auto 28px",position:"relative",animation:"glow 2s ease-in-out infinite" }}>
          <div style={{ width:72,height:72,border:`3px solid ${T.bdr}`,borderTopColor:T.acc,borderRightColor:T.accL,borderRadius:"50%",animation:"sp 1s linear infinite" }}/>
          <div style={{ position:"absolute",inset:10,border:`2px solid ${T.bdr}`,borderBottomColor:T.em,borderLeftColor:"#fbbf24",borderRadius:"50%",animation:"sp 1.8s linear infinite reverse" }}/>
          <div style={{ position:"absolute",inset:20,border:`1.5px solid ${T.bdr}`,borderTopColor:"#c084fc",borderRadius:"50%",animation:"sp 2.5s linear infinite" }}/>
        </div>

        <h2 style={{ fontSize:22,fontWeight:600,marginBottom:6,letterSpacing:"-0.01em" }}>
          Generating your scorecard{name?`, ${name}`:""}{"...".slice(0,dotCount+1)}
        </h2>
        <p className="mn" style={{ fontSize:11,color:T.txD,marginBottom:32,display:"flex",alignItems:"center",gap:8,justifyContent:"center" }}>
          <span style={{ width:6,height:6,borderRadius:"50%",background:T.acc,display:"inline-block",animation:"pulse 1.5s ease-in-out infinite" }}/>
          {elapsed}s elapsed
        </p>

        {/* Progress stages */}
        <div style={{ textAlign:"left",marginBottom:32,padding:"0 12px",background:T.sf,borderRadius:14,border:`1px solid ${T.bdr}`,padding:"16px 18px" }}>
          {stages.map((s,i) => {
            const active = i === Math.min(stage, stages.length-1);
            return (
              <div key={i} style={{ display:"flex",alignItems:"center",gap:14,marginBottom:i<stages.length-1?14:0,animation:`fi 0.4s ease ${i*0.15}s both` }}>
                <div style={{
                  width:30,height:30,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0,
                  background: s.done ? `${T.em}15` : active ? `${T.acc}15` : "transparent",
                  border: `1.5px solid ${s.done ? T.em : active ? T.acc : T.bdr}`,
                  transition:"all 0.3s ease",
                  boxShadow: s.done ? `0 0 12px ${T.em}15` : active ? `0 0 12px ${T.acc}15` : "none",
                }}>
                  {s.done ? <span style={{color:T.em,fontSize:14,fontWeight:700}}>✓</span> : <span>{s.icon}</span>}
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

        {/* Did-you-know cards */}
        <div key={factIdx} style={{
          background:`linear-gradient(145deg,${T.card},${T.sf})`,
          border:`1px solid ${T.bdr}`,borderRadius:18,padding:"22px 24px",
          animation:"uScale 0.5s cubic-bezier(0.16,1,0.3,1)",textAlign:"left",
          boxShadow:`0 4px 24px ${T.bg}`,
        }}>
          <div style={{
            display:"inline-flex",alignItems:"center",gap:5,padding:"4px 12px",borderRadius:8,fontSize:10,fontWeight:600,
            letterSpacing:0.8,marginBottom:12,
            background: fact.cat.includes("MIND")||fact.cat.includes("WILD")?"rgba(251,113,133,0.12)":fact.cat.includes("TRY")||fact.cat.includes("SECRET")||fact.cat.includes("POWER")?"rgba(52,211,153,0.12)":fact.cat.includes("TRUE")||fact.cat.includes("REAL")||fact.cat.includes("HAPPENED")?"rgba(251,191,36,0.12)":"rgba(168,85,247,0.12)",
            color: fact.cat.includes("MIND")||fact.cat.includes("WILD")?"#fb7185":fact.cat.includes("TRY")||fact.cat.includes("SECRET")||fact.cat.includes("POWER")?T.em:fact.cat.includes("TRUE")||fact.cat.includes("REAL")||fact.cat.includes("HAPPENED")?"#fbbf24":"#c084fc",
          }}><span>{fact.icon}</span> {fact.cat}</div>
          <p style={{ fontSize:14,color:T.tx2,lineHeight:1.7 }}>{fact.text}</p>
        </div>

        {/* Dot indicators */}
        <div style={{ display:"flex",gap:5,justifyContent:"center",marginTop:14 }}>
          {Array.from({length:6}).map((_,i) => (
            <div key={i} style={{ width:factIdx%6===i?18:5,height:5,borderRadius:3,background:factIdx%6===i?`linear-gradient(90deg,${T.acc},${T.accL})`:T.bdr,transition:"all 0.4s cubic-bezier(0.16,1,0.3,1)" }}/>
          ))}
        </div>

        {elapsed > 20 && (
          <p style={{ marginTop:18,fontSize:12,color:T.txD,animation:"fi 0.5s ease" }}>
            Almost there — crunching the numbers...
          </p>
        )}
      </div>

      {/* Creator watermark */}
      <div style={{ position:"absolute",bottom:20 }}>
        <BrandBadge size="sm" />
      </div>
    </div>
  );
}

function Err({ msg, onRetry }) {
  return (
    <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,textAlign:"center",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:"30%",left:"50%",transform:"translateX(-50%)",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(251,113,133,0.08),transparent)",filter:"blur(80px)",pointerEvents:"none" }}/>
      <div style={{ position:"relative",zIndex:1,animation:"uScale 0.5s cubic-bezier(0.16,1,0.3,1)" }}>
        <div style={{ width:56,height:56,margin:"0 auto 20px",borderRadius:16,background:"rgba(251,113,133,0.1)",border:"1px solid rgba(251,113,133,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26 }}>⚠</div>
        <h2 style={{ fontSize:20,fontWeight:600,marginBottom:10 }}>Report Generation Failed</h2>
        <p style={{ color:T.tx2,maxWidth:400,lineHeight:1.65,marginBottom:6,fontSize:14 }}>{msg}</p>
        <p style={{ color:T.txD,fontSize:13,maxWidth:380,marginBottom:28 }}>Your answers are saved — just retry.</p>
        <button onClick={onRetry} style={{ padding:"14px 32px",background:grad,border:"none",borderRadius:12,color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"'Outfit',sans-serif",boxShadow:`0 6px 24px ${T.accG}`,transition:"all 0.25s" }}
          onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 10px 32px ${T.accG}`}}
          onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow=`0 6px 24px ${T.accG}`}}
        >Retry →</button>
      </div>
    </div>
  );
}

// ─── VISUAL REPORT (4 Hook Cards + Full PDF) ───
function Rpt({ data, name, answers, deepDiveStatus, onRequestDeepDive }) {
  const d = data || {};
  if (!d.level) {
    return (
      <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:T.bg,color:T.tx,padding:32,textAlign:"center",fontFamily:"'Outfit',sans-serif" }}>
        <div style={{ fontSize:40,marginBottom:16 }}>⏳</div>
        <h2 style={{ fontSize:20,fontWeight:600,marginBottom:8 }}>Loading your report...</h2>
        <p style={{ color:T.tx2,fontSize:14 }}>Your results are being generated.</p>
      </div>
    );
  }
  const levelColors = { 1:"#ef4444",2:"#f97316",3:"#fbbf24",4:"#34d399",5:T.accL,6:"#c084fc" };
  const lvlColor = levelColors[d.level] || T.accL;
  const pct = d.percentile || 50;
  const hasDeepData = !!(d.strengths && d.actions);

  // ── PDF HELPERS ──
  const pdfStyles = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Inter',system-ui,sans-serif;color:#1a1a2e;padding:32px 40px;max-width:800px;margin:0 auto;font-size:13px;line-height:1.6}
h1{font-size:26px;font-weight:700;margin-bottom:4px;letter-spacing:-0.02em}h2{font-size:10px;color:#888;letter-spacing:2px;margin-bottom:24px}
h3{font-size:14px;color:#7c3aed;font-weight:600}
.badge{display:inline-block;padding:2px 8px;border-radius:5px;font-size:10px;font-weight:600;margin-right:4px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:8px 0}
.grid-item{padding:10px;border:1px solid #eee;border-radius:8px;text-align:center}
.bar-wrap{height:5px;background:#eee;border-radius:3px;margin:4px 0 10px;overflow:hidden}
.bar-fill{height:100%;border-radius:3px}
.sec{break-inside:avoid;margin-bottom:16px;border:1px solid #e5e5e5;border-radius:10px;padding:16px 20px}
.sec h3{margin:0 0 10px}
@media print{body{padding:20px}div{break-inside:avoid}}`;
  const sec = (title, content) => `<div class="sec"><h3>${title}</h3>${content}</div>`;
  const dt = new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
  const pdfHeader = (title) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${name||"AI"} Pulse Check Report</title><style>${pdfStyles}</style></head><body>
<div style="text-align:center;margin-bottom:28px"><h1>${title}</h1><h2>GENERATED ${dt.toUpperCase()} • BENCHMARKED AGAINST LIVE DATA</h2><p style="font-size:11px;color:#7c3aed;margin-top:6px">by <a href="${BRAND.linkedin}" style="color:#7c3aed;text-decoration:none;font-weight:600">${BRAND.name}</a></p></div>`;
  const pdfFooter = `<div style="text-align:center;padding:16px 0;border-top:1px solid #eee;font-size:10px;color:#aaa;margin-top:8px">AI Pulse Check • ${dt} • Benchmarked against live data<br/><br/><a href="${BRAND.linkedin}" style="color:#7c3aed;text-decoration:none;font-weight:600;font-size:11px">${BRAND.name} — Connect on LinkedIn →</a></div></body></html>`;

  const coreSections = () => {
    let h = "";
    h += sec("🎯 AI Maturity Level", `<div style="font-size:20px;font-weight:700;color:${lvlColor};margin-bottom:4px">Level ${d.level}: ${d.levelName}</div><p>${d.levelDesc}</p><div style="margin-top:8px;padding:5px 12px;background:#f0ecff;border-radius:6px;display:inline-block;font-weight:600;color:#7c3aed;font-size:12px">Top ${100-pct}%</div>`);
    if(d.quickStats) h += `<div class="grid" style="margin-bottom:16px">${d.quickStats.map(s=>`<div class="grid-item"><div style="font-size:18px;font-weight:700;color:${s.color||"#7c3aed"}">${s.value}</div><div style="font-size:10px;color:#888">${s.label}</div></div>`).join("")}</div>`;
    if(d.comparisons) h += sec("📊 You vs Peers"+(d.peerGroup?` <span style="font-size:10px;color:#888;font-weight:400">(${d.peerGroup})</span>`:""), d.comparisons.map(c=>`<div style="margin-bottom:6px"><div style="display:flex;justify-content:space-between;font-size:11px"><span>${c.label}</span><span style="color:#7c3aed">You: ${c.you}% | Avg: ${c.avg}%</span></div><div class="bar-wrap"><div class="bar-fill" style="width:${c.you}%;background:${c.you>=c.avg?"#7c3aed":"#f97316"}"></div></div></div>`).join("")+(d.peerInsight?`<p style="padding:6px 10px;background:#f0fdf4;border-left:2px solid #34d399;border-radius:4px;margin-top:6px;font-size:12px">${d.peerInsight}</p>`:""));
    if(d.earningPower) h += sec("💰 Earning Power", `<p style="font-size:15px;font-weight:600;color:#d97706;margin-bottom:10px">${d.earningPower.headline}</p><div class="grid" style="grid-template-columns:1fr 1fr auto"><div class="grid-item" style="border-color:#fecaca"><div style="font-size:10px;color:#888">Without AI</div><div style="font-size:16px;font-weight:700;color:#ef4444">${d.earningPower.salaryWithout}</div></div><div class="grid-item" style="border-color:#bbf7d0"><div style="font-size:10px;color:#888">With AI</div><div style="font-size:16px;font-weight:700;color:#22c55e">${d.earningPower.salaryWith}</div></div><div class="grid-item" style="border-color:#c4b5fd"><div style="font-size:10px;color:#888">Premium</div><div style="font-size:16px;font-weight:700;color:#7c3aed">+${d.earningPower.premium}</div></div></div>`+(d.earningPower.insights||[]).map(i=>`<p style="margin:3px 0;font-size:11px">${i.icon} ${i.text}</p>`).join(""));
    if(d.topBlindSpot) h += sec("🔍 Blind Spot", `<strong style="color:#dc2626">${d.topBlindSpot.title}</strong><br/>${d.topBlindSpot.detail}`);
    if(d.topAction) h += sec("🎯 #1 Move", `<strong>${d.topAction.action}</strong><br/>${d.topAction.detail}${d.topAction.timeframe?` <span class="badge" style="background:#f0ecff;color:#7c3aed">${d.topAction.timeframe}</span>`:""}`);
    if(d.recommendedCert) h += sec("🎓 Recommended Certification", `<strong>${d.recommendedCert.name}</strong> — ${d.recommendedCert.provider}<p style="margin:4px 0;font-size:12px">${d.recommendedCert.whyThisOne}</p><div style="display:flex;gap:12px;font-size:11px;color:#666"><span>Cost: ${d.recommendedCert.cost||"—"}</span><span>Duration: ${d.recommendedCert.duration||"—"}</span><span style="color:#166534">Impact: ${d.recommendedCert.salaryImpact||"—"}</span></div>`);
    if(d.funFact) h += `<div style="text-align:center;padding:12px 16px;background:#f8f7ff;border-radius:8px;margin-bottom:14px"><p style="font-size:12px;color:#555;font-style:italic">💡 ${d.funFact}</p></div>`;
    return h;
  };

  const deepSections = () => {
    let h = "";
    if(d.strengths) h += sec("💪 Strengths", d.strengths.map(s=>`<div style="margin-bottom:6px;padding:6px 10px;background:#f0fdf4;border-radius:6px"><strong style="color:#166534;font-size:12px">✓ ${s.title}</strong><br/><span style="font-size:12px">${s.detail}</span></div>`).join(""));
    if(d.blindSpots) h += sec("🔍 All Blind Spots", d.blindSpots.map(s=>`<div style="margin-bottom:6px;padding:6px 10px;background:#fff5f5;border-radius:6px"><strong style="color:#dc2626;font-size:12px">${s.title}</strong><br/><span style="font-size:12px">${s.detail}</span></div>`).join(""));
    if(d.trends) h += sec("🔥 Industry Trends", d.trends.map(t=>`<div style="margin-bottom:4px;font-size:12px"><strong>${t.icon||"→"} ${t.title}</strong> — ${t.detail}</div>`).join(""));
    if(d.actions) h += sec("🎯 30-Day Action Plan", d.actions.map((a,i)=>`<div style="display:flex;gap:8px;margin-bottom:8px"><div style="width:22px;height:22px;border-radius:6px;background:#f0ecff;display:flex;align-items:center;justify-content:center;font-weight:700;color:#7c3aed;font-size:11px;flex-shrink:0">${i+1}</div><div><strong style="font-size:12px">${a.action}</strong><br/><span style="font-size:11px;color:#666">${a.detail}</span>${a.timeframe?` <span class="badge" style="background:#f0ecff;color:#7c3aed">${a.timeframe}</span>`:""}</div></div>`).join(""));
    if(d.tools) h += sec("🛠 Tools", `<div class="grid">${d.tools.map(t=>`<div class="grid-item"><strong style="font-size:12px">${t.name}</strong><br/><span style="font-size:10px;color:#666">${t.why}</span><br/><span class="badge" style="background:${t.free?"#dcfce7;color:#166534":"#fef3c7;color:#92400e"}">${t.free?"FREE":"PAID"}</span></div>`).join("")}</div>`);
    if(d.learningPath) h += sec("📚 Learning Path — "+(d.learningPath.headline||""), (d.learningPath.steps||[]).map(s=>`<div style="margin-bottom:10px;padding:8px 12px;border:1px solid #eee;border-radius:6px"><strong style="font-size:12px">Step ${s.order}: ${s.title}</strong> <span class="badge" style="background:${s.difficulty==="Beginner"?"#dcfce7;color:#166534":"#fef3c7;color:#92400e"}">${s.difficulty}</span><p style="font-size:11px">${s.what}</p><p style="font-size:10px;color:#888">📍 ${s.where} • ⏱ ${s.duration} • ${s.cost}</p>${s.unlocks?`<p style="font-size:11px;color:#166534">🔓 ${s.unlocks}</p>`:""}</div>`).join(""));
    if(d.certifications) h += sec("🏆 Certifications", d.certifications.map(c=>`<div style="margin-bottom:10px;padding:10px 14px;border:1px solid #eee;border-radius:6px"><strong style="font-size:12px">${c.name}</strong> — ${c.provider}<p style="margin:4px 0;font-size:11px">${c.whyThisOne}</p><div style="display:flex;gap:10px;font-size:11px"><span>Cost: ${c.cost}</span><span>Time: ${c.timeToComplete}</span><span style="color:#166534">Impact: ${c.salaryImpact}</span></div></div>`).join(""));
    if(d.careerPaths) h += sec("🚀 Career Paths", d.careerPaths.map(p=>`<div style="margin-bottom:8px;padding:8px 12px;border:1px solid #eee;border-radius:6px"><strong style="font-size:12px">${p.role}</strong> from ${p.from}<br/><strong style="color:#22c55e">${p.salaryRange}</strong> • ${p.moveType} • Demand: ${p.demand}<br/><span style="font-size:11px">Skills: ${p.skills}</span></div>`).join(""));
    if(d.promotionInsight) h += sec("⚡ Promotion Accelerator", `<strong style="color:#22c55e;font-size:12px">${d.promotionInsight.title}</strong><p style="font-size:12px">${d.promotionInsight.detail}</p><div class="grid" style="grid-template-columns:1fr 1fr"><div class="grid-item" style="border-color:#fecaca"><div style="font-size:10px;color:#888">Without AI</div><div style="font-size:16px;font-weight:700;color:#ef4444">${d.promotionInsight.avgTimeWithout}</div></div><div class="grid-item" style="border-color:#bbf7d0"><div style="font-size:10px;color:#888">With AI</div><div style="font-size:16px;font-weight:700;color:#22c55e">${d.promotionInsight.avgTimeWith}</div></div></div>`);
    return h;
  };

  const openReport = (html) => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const w = window.open(url, "_blank");
    if (w) { w.onload = () => { setTimeout(() => w.print(), 500); }; }
    else { const a = document.createElement("a"); a.href = url; a.download = `AI_Pulse_Report_${(name||"Report").replace(/\s+/g,"_")}_${new Date().toISOString().slice(0,10)}.html`; a.click(); }
    URL.revokeObjectURL(url);
  };

  const handleQuickReport = () => {
    openReport(pdfHeader(`${name?name+"'s ":""}AI Scorecard — Quick Summary`) + coreSections() + pdfFooter);
  };

  const handleFullReport = () => {
    openReport(pdfHeader(`${name?name+"'s ":""}AI Pulse Check — Full Deep-Dive Report`) + coreSections() + `<div style="margin:24px 0 16px;text-align:center;padding:10px;border-top:2px solid #7c3aed;border-bottom:2px solid #7c3aed"><h3 style="margin:0;font-size:13px;letter-spacing:2px;color:#7c3aed">DEEP-DIVE ANALYSIS</h3></div>` + deepSections() + pdfFooter);
  };

  const handleShare = async () => {
    const shareData = {
      title: `AI Pulse Check — by ${BRAND.name}`,
      text: `I scored Level ${S(d.level)} (${S(d.levelName)}) on the AI Pulse Check by ${BRAND.name}! Take yours →`,
      url: typeof window !== "undefined" ? window.location.origin : "",
    };
    if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share(shareData); return; } catch {}
    }
    try { await navigator.clipboard.writeText(shareData.text + "\n" + shareData.url); alert("Link copied to clipboard!"); }
    catch { prompt("Copy this link to share:", shareData.url); }
  };

  const Gauge = ({ value, max, color, size=120, label }) => {
    const r = (size - 12) / 2;
    const circ = 2 * Math.PI * r;
    const filled = (value / max) * circ * 0.75;
    return (
      <div style={{ position:"relative",width:size,height:size,display:"flex",alignItems:"center",justifyContent:"center" }}>
        <svg width={size} height={size} style={{ transform:"rotate(135deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.bdr} strokeWidth={8} strokeDasharray={`${circ*0.75} ${circ*0.25}`} strokeLinecap="round"/>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8} strokeDasharray={`${filled} ${circ-filled}`} strokeLinecap="round" style={{ transition:"stroke-dasharray 1.5s ease" }}/>
        </svg>
        <div style={{ position:"absolute",textAlign:"center" }}>
          <div style={{ fontSize:size*0.28,fontWeight:700,color }}>{value}</div>
          <div style={{ fontSize:9,color:T.txD,marginTop:-2 }}>{label}</div>
        </div>
      </div>
    );
  };

  const ScoreBar = ({ label, you, avg }) => (
    <div style={{ marginBottom:16 }}>
      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
        <span style={{ fontSize:13,color:T.tx2,fontWeight:400 }}>{label}</span>
        <div style={{ display:"flex",gap:14 }}>
          <span className="mn" style={{ fontSize:11,color:T.accL,fontWeight:500 }}>You: {you}%</span>
          <span className="mn" style={{ fontSize:11,color:T.txD }}>Avg: {avg}%</span>
        </div>
      </div>
      <div style={{ position:"relative",height:8,background:T.bdr,borderRadius:4,overflow:"hidden" }}>
        <div style={{ position:"absolute",height:"100%",width:`${avg}%`,background:`${T.txD}40`,borderRadius:4,transition:"width 1s ease" }}/>
        <div style={{ position:"absolute",height:"100%",width:`${you}%`,background:you>=avg?`linear-gradient(90deg,${T.acc},${T.accL},#c084fc)`:`linear-gradient(90deg,#f97316,#fbbf24)`,borderRadius:4,transition:"width 1.2s cubic-bezier(0.16,1,0.3,1)",boxShadow:you>=avg?`0 0 12px ${T.acc}30`:`0 0 12px #f9731630` }}/>
      </div>
    </div>
  );

  const StatCard = ({ icon, value, label, color=T.accL }) => (
    <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:12,padding:"14px 12px",textAlign:"center",flex:"1 1 130px" }}>
      <div style={{ fontSize:18,marginBottom:4 }}>{icon}</div>
      <div style={{ fontSize:20,fontWeight:700,color,letterSpacing:"-0.02em" }}>{value}</div>
      <div style={{ fontSize:9,color:T.txD,marginTop:2,letterSpacing:0.5,textTransform:"uppercase" }}>{label}</div>
    </div>
  );

  return (
    <div className="noise" style={{ maxWidth:640,margin:"0 auto",padding:"20px 16px",animation:"fi 0.4s ease",position:"relative" }}>

      {/* ── HEADER ── */}
      <div style={{ textAlign:"center",marginBottom:32,animation:"uScale 0.5s cubic-bezier(0.16,1,0.3,1)",position:"relative" }}>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:16 }}>
          <div style={{ width:24,height:24,borderRadius:7,background:grad,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <span className="mn" style={{ fontSize:10,color:T.txD,letterSpacing:1.5 }}>AI PULSE CHECK</span>
          <span className="mn" style={{ fontSize:9,color:T.txD }}>|</span>
          <span className="mn" style={{ fontSize:9,color:T.txD,letterSpacing:1 }}>{BRAND.sub.toUpperCase()}</span>
        </div>
        <h1 className="sr" style={{ fontSize:"clamp(28px,6.5vw,36px)",fontWeight:400,fontStyle:"italic",marginBottom:6,letterSpacing:"-0.02em" }}>{name ? `${name}'s` : "Your"} AI <span className="shimmer-text">Scorecard</span></h1>
        <p className="mn" style={{ fontSize:9,color:T.txD,letterSpacing:1.2 }}>{new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}).toUpperCase()} • LIVE BENCHMARKED</p>
      </div>

      {/* ── CARD 1: LEVEL + GAUGE ── */}
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"28px 24px",marginBottom:12,animation:"u 0.5s cubic-bezier(0.16,1,0.3,1) 0.05s both",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",top:-40,right:-40,width:160,height:160,borderRadius:"50%",background:`radial-gradient(circle,${lvlColor}08,transparent)`,pointerEvents:"none" }}/>
        <div style={{ display:"flex",alignItems:"center",gap:24,flexWrap:"wrap",justifyContent:"center" }}>
          <Gauge value={d.level} max={6} color={lvlColor} size={120} label="of 6"/>
          <div style={{ flex:1,minWidth:200 }}>
            <div className="mn" style={{ fontSize:9,color:lvlColor,letterSpacing:2,marginBottom:6,fontWeight:500 }}>MATURITY LEVEL</div>
            <h2 style={{ fontSize:22,fontWeight:700,marginBottom:6,letterSpacing:"-0.02em" }}>Level {S(d.level)}: <span style={{ color:lvlColor }}>{S(d.levelName)}</span></h2>
            <p style={{ fontSize:13,color:T.tx2,lineHeight:1.6,marginBottom:12 }}>{S(d.levelDesc)}</p>
            <div style={{ position:"relative",height:26,background:T.bdr,borderRadius:13,overflow:"hidden" }}>
              <div style={{ height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${T.acc},${lvlColor})`,borderRadius:13,transition:"width 1.5s cubic-bezier(0.16,1,0.3,1)",display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:10 }}>
                <span className="mn" style={{ fontSize:10,color:"#fff",fontWeight:600 }}>Top {100-pct}%</span>
              </div>
            </div>
            <div style={{ display:"flex",justifyContent:"space-between",marginTop:5 }}>
              <span style={{ fontSize:10,color:T.txD }}>Bottom</span>
              <span style={{ fontSize:10,color:T.txD }}>Top 1%</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── QUICK STATS ── */}
      <div style={{ display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.1s both" }}>
        {(d.quickStats||[]).map((s,i) => <StatCard key={i} icon={s.icon} value={s.value} label={s.label} color={s.color||T.accL}/>)}
      </div>

      {/* ── CARD 2: PEER COMPARISON ── */}
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:12,animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.15s both" }}>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16 }}>
          <h3 style={{ fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:8 }}><span style={{fontSize:16}}>📊</span> You vs Your Peers</h3>
          <span className="mn" style={{ fontSize:9,color:T.txD,letterSpacing:0.5 }}>{S(d.peerGroup)||"Industry avg"}</span>
        </div>
        {(d.comparisons||[]).map((c,i) => <ScoreBar key={i} label={c.label} you={c.you} avg={c.avg}/>)}
        {d.peerInsight && <p style={{ fontSize:12,color:T.tx2,lineHeight:1.6,marginTop:8,padding:"10px 14px",background:`${T.em}06`,borderRadius:10,borderLeft:`2px solid ${T.em}` }}>{S(d.peerInsight)}</p>}
      </div>

      {/* ── CARD 3: EARNING POWER ── */}
      {d.earningPower && (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:12,animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.2s both",position:"relative",overflow:"hidden" }}>
        <h3 style={{ fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:8,marginBottom:12 }}><span style={{fontSize:16}}>💰</span> AI & Your Earning Power</h3>
        <p style={{ fontSize:15,fontWeight:600,color:"#fbbf24",marginBottom:16,lineHeight:1.4 }}>{S(d.earningPower.headline)}</p>
        <div style={{ display:"flex",gap:8,marginBottom:14,flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 130px",padding:"14px 16px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}`,textAlign:"center" }}>
            <div style={{ fontSize:9,color:T.txD,marginBottom:4,letterSpacing:0.8,textTransform:"uppercase" }}>Without AI</div>
            <div style={{ fontSize:19,fontWeight:700,color:"#fb7185" }}>{S(d.earningPower.salaryWithout)}</div>
          </div>
          <div style={{ flex:"1 1 130px",padding:"14px 16px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}`,textAlign:"center" }}>
            <div style={{ fontSize:9,color:T.txD,marginBottom:4,letterSpacing:0.8,textTransform:"uppercase" }}>With AI</div>
            <div style={{ fontSize:19,fontWeight:700,color:T.em }}>{S(d.earningPower.salaryWith)}</div>
          </div>
          <div style={{ flex:"1 1 70px",padding:"14px 16px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}`,textAlign:"center",display:"flex",flexDirection:"column",justifyContent:"center" }}>
            <div style={{ fontSize:9,color:T.txD,marginBottom:2,letterSpacing:0.8,textTransform:"uppercase" }}>Premium</div>
            <div style={{ fontSize:20,fontWeight:700,color:T.accL }}>+{S(d.earningPower.premium)}</div>
          </div>
        </div>
        {(d.earningPower.insights||[]).map((ins,i) => (
          <div key={i} style={{ display:"flex",gap:8,marginBottom:6,padding:"8px 12px",background:T.sf,borderRadius:10 }}>
            <span style={{ fontSize:13,flexShrink:0 }}>{S(ins.icon)}</span>
            <p style={{ fontSize:12,color:T.tx2,lineHeight:1.55 }}>{S(ins.text)}</p>
          </div>
        ))}
      </div>
      )}

      {/* ── CARD 4: YOUR #1 MOVE ── */}
      {(d.topBlindSpot || d.topAction) && (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:12,animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.25s both" }}>
        <h3 style={{ fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:8,marginBottom:14 }}><span style={{fontSize:16}}>🎯</span> Your #1 Move</h3>
        {d.topBlindSpot && (
          <div style={{ marginBottom:12,padding:"12px 14px",background:T.sf,borderRadius:12,borderLeft:`2px solid #fb7185` }}>
            <div className="mn" style={{ fontSize:9,color:"#fb7185",fontWeight:500,letterSpacing:1,marginBottom:4 }}>BLIND SPOT</div>
            <div style={{ fontSize:13,fontWeight:600,color:T.tx,marginBottom:3 }}>{S(d.topBlindSpot.title)}</div>
            <div style={{ fontSize:12,color:T.tx2,lineHeight:1.55 }}>{S(d.topBlindSpot.detail)}</div>
          </div>
        )}
        {d.topAction && (
          <div style={{ padding:"12px 14px",background:T.sf,borderRadius:12,borderLeft:`2px solid ${T.em}` }}>
            <div className="mn" style={{ fontSize:9,color:T.em,fontWeight:500,letterSpacing:1,marginBottom:4 }}>ACTION</div>
            <div style={{ fontSize:13,fontWeight:600,color:T.tx,marginBottom:3 }}>{S(d.topAction.action)}</div>
            <div style={{ fontSize:12,color:T.tx2,lineHeight:1.55 }}>{S(d.topAction.detail)}</div>
            {d.topAction.timeframe && <span className="mn" style={{ fontSize:9,color:T.acc,marginTop:4,display:"inline-block" }}>{S(d.topAction.timeframe)}</span>}
          </div>
        )}
      </div>
      )}

      {/* ── RECOMMENDED CERTIFICATION ── */}
      {d.recommendedCert && (
      <div style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:12,animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.3s both" }}>
        <h3 style={{ fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:8,marginBottom:14 }}><span style={{fontSize:16}}>🎓</span> Recommended Certification</h3>
        <div style={{ padding:"16px 18px",background:T.sf,borderRadius:12,border:`1px solid ${T.bdr}`,marginBottom:12 }}>
          <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:10 }}>
            <div>
              <div style={{ fontSize:16,fontWeight:700,color:T.tx,marginBottom:4 }}>{S(d.recommendedCert.name)}</div>
              <div className="mn" style={{ fontSize:11,color:T.accL }}>{S(d.recommendedCert.provider)}</div>
            </div>
            {d.recommendedCert.difficulty && (
              <span style={{ padding:"3px 10px",borderRadius:6,fontSize:11,fontWeight:500,
                background: d.recommendedCert.difficulty==="Beginner"?"rgba(52,211,153,0.12)":d.recommendedCert.difficulty==="Intermediate"?"rgba(251,191,36,0.12)":"rgba(251,113,133,0.12)",
                color: d.recommendedCert.difficulty==="Beginner"?T.em:d.recommendedCert.difficulty==="Intermediate"?"#fbbf24":"#fb7185",
              }}>{S(d.recommendedCert.difficulty)}</span>
            )}
          </div>
          <p style={{ fontSize:13,color:T.tx2,lineHeight:1.6,marginBottom:12 }}>{S(d.recommendedCert.whyThisOne)}</p>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:8 }}>
            {d.recommendedCert.cost && (
              <div style={{ padding:"8px 10px",background:T.card,borderRadius:8,textAlign:"center" }}>
                <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Cost</div>
                <div className="mn" style={{ fontSize:13,fontWeight:600,color:T.em }}>{S(d.recommendedCert.cost)}</div>
              </div>
            )}
            {d.recommendedCert.duration && (
              <div style={{ padding:"8px 10px",background:T.card,borderRadius:8,textAlign:"center" }}>
                <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Duration</div>
                <div className="mn" style={{ fontSize:13,fontWeight:600,color:T.accL }}>{S(d.recommendedCert.duration)}</div>
              </div>
            )}
            {d.recommendedCert.salaryImpact && (
              <div style={{ padding:"8px 10px",background:T.card,borderRadius:8,textAlign:"center" }}>
                <div style={{ fontSize:10,color:T.txD,marginBottom:2 }}>Salary Impact</div>
                <div className="mn" style={{ fontSize:13,fontWeight:600,color:"#fbbf24" }}>{S(d.recommendedCert.salaryImpact)}</div>
              </div>
            )}
          </div>
        </div>
        {d.recommendedCert.resumePower && (
          <div style={{ display:"flex",gap:8,alignItems:"center",padding:"8px 12px",background:`${T.em}08`,borderRadius:8 }}>
            <span style={{ fontSize:12 }}>✨</span>
            <span style={{ fontSize:12,color:T.tx2 }}>Resume Power: <strong style={{ color:T.em }}>{S(d.recommendedCert.resumePower)}</strong></span>
          </div>
        )}
      </div>
      )}

      {/* ── FUN FACT ── */}
      {d.funFact && (
        <div style={{ background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:12,padding:"16px 20px",marginBottom:12,animation:"u 0.4s ease 0.35s both",display:"flex",alignItems:"flex-start",gap:12 }}>
          <span style={{ fontSize:16,flexShrink:0,marginTop:1 }}>💡</span>
          <p style={{ fontSize:12,color:T.tx2,lineHeight:1.6,fontStyle:"italic" }}>{S(d.funFact)}</p>
        </div>
      )}

      {/* ── DOWNLOAD OPTIONS ── */}
      <div className="no-print" style={{ background:T.card,border:`1px solid ${T.bdr}`,borderRadius:16,padding:"22px 24px",marginBottom:12,animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.4s both" }}>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4 }}>
          <h3 style={{ fontSize:14,fontWeight:600,display:"flex",alignItems:"center",gap:8 }}><span style={{fontSize:16}}>📥</span> Download Your Report</h3>
        </div>
        <p style={{ fontSize:12,color:T.txD,marginBottom:14 }}>Choose the version you want:</p>
        <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
          {/* Quick report */}
          <button onClick={handleQuickReport} style={{ flex:"1 1 200px",textAlign:"left",padding:"16px 18px",background:T.sf,border:`1.5px solid ${T.bdr}`,borderRadius:12,cursor:"pointer",fontFamily:"inherit",transition:"all 0.2s",position:"relative" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.em;e.currentTarget.style.transform="translateY(-1px)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.bdr;e.currentTarget.style.transform="translateY(0)"}}
          >
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
              <div style={{ width:32,height:32,borderRadius:8,background:`${T.em}12`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>📄</div>
              <div>
                <div style={{ fontSize:14,fontWeight:600,color:T.tx }}>Quick Scorecard</div>
                <div className="mn" style={{ fontSize:9,color:T.em }}>~2 pages</div>
              </div>
            </div>
            <p style={{ fontSize:11,color:T.txD,lineHeight:1.5,marginBottom:10 }}>Level, peer comparison, earning power, top action & certification</p>
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
              <span className="mn" style={{ fontSize:9,color:T.txD }}>Instant download</span>
              <span style={{ fontSize:12,fontWeight:600,color:T.em,display:"flex",alignItems:"center",gap:4 }}>Download →</span>
            </div>
          </button>
          {/* Full deep-dive */}
          <button onClick={() => {
            if (hasDeepData) handleFullReport();
            else if (deepDiveStatus === "idle" || deepDiveStatus === "error") onRequestDeepDive();
          }} style={{ flex:"1 1 200px",textAlign:"left",padding:"16px 18px",background:deepDiveStatus==="loading"?`${T.acc}04`:hasDeepData?`${T.acc}05`:T.sf,border:`1.5px solid ${hasDeepData?`${T.acc}25`:T.bdr}`,borderRadius:12,cursor:deepDiveStatus==="loading"?"default":"pointer",fontFamily:"inherit",transition:"all 0.2s",position:"relative" }}
            onMouseEnter={e=>{if(deepDiveStatus!=="loading"){e.currentTarget.style.borderColor=hasDeepData?T.acc:T.accL;e.currentTarget.style.transform="translateY(-1px)"}}}
            onMouseLeave={e=>{if(deepDiveStatus!=="loading"){e.currentTarget.style.borderColor=hasDeepData?`${T.acc}25`:T.bdr;e.currentTarget.style.transform="translateY(0)"}}}
          >
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
              <div style={{ width:32,height:32,borderRadius:8,background:`${T.acc}12`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>
                {deepDiveStatus==="loading" ? <div style={{ width:16,height:16,border:`2px solid ${T.bdr}`,borderTopColor:T.acc,borderRadius:"50%",animation:"sp 0.8s linear infinite" }}/> : "📊"}
              </div>
              <div>
                <div style={{ fontSize:14,fontWeight:600,color:T.tx }}>Full Deep-Dive</div>
                <div className="mn" style={{ fontSize:9,color:T.accL }}>~6-8 pages</div>
              </div>
            </div>
            <p style={{ fontSize:11,color:T.txD,lineHeight:1.5,marginBottom:10 }}>Everything above + strengths, blind spots, 30-day plan, learning path, certifications & career paths</p>
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
              {deepDiveStatus === "idle" && <>
                <span className="mn" style={{ fontSize:9,color:T.txD }}>Takes ~20-30 seconds</span>
                <span style={{ fontSize:12,fontWeight:600,color:T.accL }}>Generate →</span>
              </>}
              {deepDiveStatus === "loading" && <>
                <span className="mn" style={{ fontSize:9,color:T.accL,display:"flex",alignItems:"center",gap:5 }}>
                  <span style={{ width:4,height:4,borderRadius:"50%",background:T.acc,animation:"pulse 1.5s ease-in-out infinite" }}/>
                  Generating your deep analysis...
                </span>
              </>}
              {deepDiveStatus === "done" && <>
                <span className="mn" style={{ fontSize:9,color:T.em }}>Ready to download</span>
                <span style={{ fontSize:12,fontWeight:600,color:T.em }}>Download →</span>
              </>}
              {deepDiveStatus === "error" && <>
                <span className="mn" style={{ fontSize:9,color:"#fb7185" }}>Generation failed — tap to retry</span>
                <span style={{ fontSize:12,fontWeight:600,color:"#fb7185" }}>Retry →</span>
              </>}
            </div>
          </button>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ textAlign:"center",padding:"24px 0",marginTop:4,animation:"u 0.4s cubic-bezier(0.16,1,0.3,1) 0.45s both" }}>
        <div style={{ display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap",marginBottom:16 }}>
          <button onClick={handleShare} className="no-print" style={{ padding:"12px 24px",background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:10,color:T.tx2,fontSize:13,fontWeight:500,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:6,transition:"all 0.15s" }}
            onMouseEnter={e=>e.currentTarget.style.borderColor=T.txD}
            onMouseLeave={e=>e.currentTarget.style.borderColor=T.bdr}
          >📤 Share Result</button>
          <button onClick={()=>window.location.reload()} className="no-print" style={{ padding:"12px 20px",background:"transparent",border:`1px solid ${T.bdr}`,borderRadius:10,color:T.txD,fontSize:13,cursor:"pointer",fontFamily:"inherit",transition:"all 0.15s" }}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=T.txD;e.currentTarget.style.color=T.tx2}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=T.bdr;e.currentTarget.style.color=T.txD}}
          >Take Again</button>
        </div>
        {/* Creator branding */}
        <div style={{ paddingTop:16,borderTop:`1px solid ${T.bdr}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
          <BrandBadge />
        </div>
      </div>
    </div>
  );
}

// ─── STORAGE HELPERS (Firebase via API + localStorage fallback) ───
async function saveResponse(answers) {
  try {
    const id = "resp_" + Date.now() + "_" + Math.random().toString(36).slice(2,8);
    const entry = { ...answers, _ts: new Date().toISOString(), _id: id };
    fetch("/api/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    }).catch(() => {});
    if (typeof window !== "undefined") {
      const all = JSON.parse(localStorage.getItem("aipulse_responses") || "[]");
      all.push(entry);
      localStorage.setItem("aipulse_responses", JSON.stringify(all));
      localStorage.setItem("aipulse_count", String(all.length));
    }
    return true;
  } catch (e) { console.error("Save failed:", e); return false; }
}

async function loadAllResponses() {
  try {
    const r = await fetch("/api/responses");
    if (r.ok) {
      const d = await r.json();
      if (d.responses && d.responses.length > 0) return d.responses;
    }
  } catch (e) { console.warn("Firebase load failed, using localStorage:", e); }
  try {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem("aipulse_responses") || "[]")
      .sort((a, b) => (b._ts || "").localeCompare(a._ts || ""));
  } catch (e) { return []; }
}

async function getCount() {
  try {
    const r = await fetch("/api/responses");
    if (r.ok) {
      const d = await r.json();
      if (typeof d.count === "number") return d.count;
      if (d.count != null) return Number(d.count) || 0;
    }
  } catch (e) {}
  try {
    if (typeof window === "undefined") return 0;
    return parseInt(localStorage.getItem("aipulse_count") || "0", 10) || 0;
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

  if (!data || !Array.isArray(data)) {
    return (
      <div style={{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:T.bg,padding:32 }}>
        <p style={{ color:T.tx2,fontSize:14,marginBottom:16 }}>Could not load survey data.</p>
        <button onClick={onClose} style={{ padding:"8px 16px",background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:8,color:T.tx2,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>← Back</button>
      </div>
    );
  }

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
  const locations = countBy("location");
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

  const recent = data.slice(0, 10);

  return (
    <div style={{ minHeight:"100vh",background:T.bg,padding:"20px 16px",maxWidth:800,margin:"0 auto" }}>
      <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:24,animation:"u 0.4s ease" }}>
        <div>
          <div className="mn" style={{ fontSize:10,color:T.acc,letterSpacing:2,marginBottom:4 }}>ADMIN DASHBOARD</div>
          <h1 style={{ fontSize:24,fontWeight:700 }}>Survey Analytics</h1>
        </div>
        <button onClick={onClose} style={{ padding:"8px 16px",background:T.sf,border:`1px solid ${T.bdr}`,borderRadius:8,color:T.tx2,fontSize:13,cursor:"pointer",fontFamily:"'Outfit',sans-serif" }}>← Back</button>
      </div>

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
        <Card title="6-Month Goals" delay={0.25}>
          {goals.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            goals.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color="#fbbf24"/>)}
        </Card>
        <Card title="Location Distribution" delay={0.3}>
          {locations.length === 0 ? <p style={{color:T.txD,fontSize:13}}>No data yet</p> :
            locations.map(([l,c]) => <Bar key={l} label={l} count={c} max={total} color={T.em}/>)}
        </Card>
      </div>

      <Card title={`Recent Submissions (${Math.min(10,total)} of ${total})`} delay={0.3}>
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
                    <td style={{ padding:"8px 10px",color:T.tx2 }}>{Array.isArray(r.role) ? r.role.map(x=>x.split("/")[0].trim()).join(", ") : (r.role||"—").split("/")[0].trim()}</td>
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
  const [loadStage, setLoadStage] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [deepDiveStatus, setDeepDiveStatus] = useState("idle"); // idle | loading | done | error

  useEffect(() => { getCount().then(c => setRespCount(typeof c === "number" ? c : 0)).catch(() => setRespCount(0)); }, []);

  const handleHeaderTap = () => {
    const next = tapCount + 1;
    setTapCount(next);
    if (next >= 5) {
      setTapCount(0);
      const code = prompt("Enter admin passcode:");
      if (code === "pulse2026") { setShowAdmin(true); }
      else if (code != null) { alert("Incorrect passcode."); }
    }
    setTimeout(() => setTapCount(0), 3000);
  };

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

  const callAPI = async (sys, usr, useWebSearch = false, maxTokens = 4096) => {
    const r = await fetch("/api/report", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ system: sys, prompt: usr, useWebSearch, maxTokens }),
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({ error: "HTTP " + r.status }));
      throw new Error(err.error || "API " + r.status);
    }
    const d = await r.json();
    if (d.error) throw new Error(d.error);
    const raw = (d.text || "")
      .replace(/<\/?cite[^>]*>/gi, "")
      .replace(/&lt;\/?cite[^&]*&gt;/gi, "");
    if (!raw.trim()) throw new Error("Empty response");
    let clean = raw.replace(/```json\s*/g,"").replace(/```\s*/g,"").trim();
    try { return sanitizeReport(JSON.parse(clean)); } catch(e1) {}
    const m = clean.match(/\{[\s\S]*\}/);
    if (m) { try { return sanitizeReport(JSON.parse(m[0])); } catch(e2) {} }
    let repair = m ? m[0] : clean;
    repair = repair.replace(/,\s*$/, "");
    const ob = (repair.match(/\{/g)||[]).length;
    const cb = (repair.match(/\}/g)||[]).length;
    const osb = (repair.match(/\[/g)||[]).length;
    const csb = (repair.match(/\]/g)||[]).length;
    repair = repair.replace(/,\s*"[^"]*"?\s*:?\s*"?[^"]*$/, "");
    repair = repair.replace(/,\s*$/, "");
    for (let i = 0; i < osb - csb; i++) repair += "]";
    for (let i = 0; i < ob - cb; i++) repair += "}";
    try { return sanitizeReport(JSON.parse(repair)); } catch(e3) {}
    try {
      for (let end = repair.length; end > 50; end--) {
        let sub = repair.substring(0, end);
        sub = sub.replace(/,\s*$/, "");
        const o2 = (sub.match(/\{/g)||[]).length;
        const c2 = (sub.match(/\}/g)||[]).length;
        const o3 = (sub.match(/\[/g)||[]).length;
        const c3 = (sub.match(/\]/g)||[]).length;
        for (let i = 0; i < o3 - c3; i++) sub += "]";
        for (let i = 0; i < o2 - c2; i++) sub += "}";
        try { return sanitizeReport(JSON.parse(sub)); } catch(e) {}
      }
    } catch(e4) {}
    throw new Error("JSON parse failed after repair attempts");
  };

  const gen = useCallback(async () => {
    const sleep = ms => new Promise(res => setTimeout(res, ms));
    setIsGenerating(true);
    setPh("loading"); setLoadStage(0); setRpt(null);
    const pay = {};
    qs.forEach(q => { if (ans[q.id] !== undefined) pay[q.id] = ans[q.id]; });
    await saveResponse(pay);

    const sys = `You are an AI adoption analyst. Respond with ONLY valid JSON — no markdown fences, no preamble, no extra text. JSON must parse cleanly.`;
    const survey = JSON.stringify(pay, null, 2);
    const ind = ans.industry||"general";
    const rl = Array.isArray(ans.role) ? ans.role.join(", ") : (ans.role||"general");
    const loc = ans.location||"India";

    // ── CALL 1: Scorecard ──
    setLoadStage(1);
    try {
      const p1 = await callAPI(sys, `SURVEY:\n${survey}\n\nRole=${rl}, Industry=${ind}, Exp=${pay.experience||"mid"}, Location=${loc}.\n\nReturn JSON with these exact keys:\n- level(1-6), levelName, levelDesc(2-3 sentences referencing their answers)\n- percentile(0-100, rank among ${ind} ${rl}s in ${loc})\n- quickStats: [{icon,value,label,color}] — 4 items: Usage Frequency, Tools Used, Productivity Gain, vs Peers. Colors: #a78bfa,#34d399,#fbbf24,#c084fc\n- peerGroup: string mentioning ${loc}\n- comparisons: [{label,you(0-100),avg}] — 5 bars: AI Tool Adoption, Usage Frequency, Prompting Skill, Workflow Integration, Tool Diversity. avg=realistic ${ind} benchmarks\n- peerInsight: one-line peer comparison\n- earningPower: {headline, salaryWithout, salaryWith, premium, insights:[{icon,text}x2]} — salary localised to ${loc} (₹ LPA for India, $ for US)\n- topBlindSpot: {title, detail(2-3 sentences)}\n- topAction: {action, detail(step-by-step), timeframe}\n- recommendedCert: {name(REAL cert), provider, cost, duration, difficulty, salaryImpact, whyThisOne(2 sentences), resumePower(High/Medium/Low)}\n- funFact: one surprising AI stat for their ${ind}/${rl}\n\nBe concise. Personalise to their answers. ONLY valid JSON, no markdown.`, false, 3072);
      setRpt(p1); setPh("report"); setLoadStage(2);
    } catch (e1) {
      // One retry after 3s
      try {
        await sleep(3000);
        const p1 = await callAPI(sys, `SURVEY:\n${survey}\n\nRole=${rl}, Industry=${ind}, Exp=${pay.experience||"mid"}, Location=${loc}. Return JSON: level(1-6),levelName,levelDesc,percentile,quickStats[4],peerGroup,comparisons[5],peerInsight,earningPower{headline,salaryWithout,salaryWith,premium,insights[2]},topBlindSpot{title,detail},topAction{action,detail,timeframe},recommendedCert{name,provider,cost,duration,difficulty,salaryImpact,whyThisOne,resumePower},funFact. Localise salary to ${loc}. ONLY JSON.`, false, 3072);
        setRpt(p1); setPh("report"); setLoadStage(2);
      } catch (e2) {
        setErr(e2.message); setPh("error"); setIsGenerating(false); return;
      }
    }

    setIsGenerating(false);
  }, [ans, qs]);

  // ── CALL 2: Deep dive — only when user requests it ──
  const genDeepDive = useCallback(async () => {
    if (deepDiveStatus === "loading") return;
    setDeepDiveStatus("loading");
    const pay = {};
    qs.forEach(q => { if (ans[q.id] !== undefined) pay[q.id] = ans[q.id]; });
    const sys = `You are an AI adoption analyst. Respond with ONLY valid JSON — no markdown fences, no preamble, no extra text. JSON must parse cleanly.`;
    const survey = JSON.stringify(pay, null, 2);
    const ind = ans.industry||"general";
    const rl = Array.isArray(ans.role) ? ans.role.join(", ") : (ans.role||"general");
    const loc = ans.location||"India";

    try {
      const p2 = await callAPI(sys, `SURVEY:\n${survey}\nLevel=${rpt?.level||"?"}, Stage=${pay.ai_stage||"?"}, Goal=${pay.goal||"?"}, Role=${rl}, Industry=${ind}, Exp=${pay.experience||"mid"}, Location=${loc}\n\nDeep-dive report. Return COMPACT JSON with these keys:\n- strengths: [{title,detail}x3]\n- blindSpots: [{title,detail}x3]\n- trends: [{icon,title,detail}x3]\n- actions: [{action,detail,timeframe}x4]\n- tools: [{name,why,free(bool)}x3]\n- learningPath: {headline, steps:[{order,title,what,where,duration,cost,difficulty,unlocks}x3]}\n- certifications: [{name(REAL),provider,cost,timeToComplete,difficulty,salaryImpact,whyThisOne,resumePower}x2]\n- careerPaths: [{role,from,salaryRange,demand,moveType,skills}x2]\n- promotionInsight: {title,detail,avgTimeWithout,avgTimeWith}\n\nKeep values SHORT — 1-2 sentences max per detail field. Localise salary to ${loc}. ONLY valid JSON.`, false, 8192);
      setRpt(prev => ({ ...prev, ...p2 }));
      setDeepDiveStatus("done");
    } catch (e) {
      console.error("Deep dive failed:", e.message);
      // Retry once with even more compact prompt
      try {
        const p2 = await callAPI(sys, `SURVEY:\n${survey}\nRole=${rl},Industry=${ind},Location=${loc},Level=${rpt?.level||"?"}\n\nReturn JSON:{strengths:[{title,detail}x3],blindSpots:[{title,detail}x3],trends:[{icon,title,detail}x3],actions:[{action,detail,timeframe}x4],tools:[{name,why,free}x3],learningPath:{headline,steps:[{order,title,what,where,duration,cost,difficulty,unlocks}x3]},certifications:[{name,provider,cost,timeToComplete,difficulty,salaryImpact,whyThisOne,resumePower}x2],careerPaths:[{role,from,salaryRange,demand,moveType,skills}x2],promotionInsight:{title,detail,avgTimeWithout,avgTimeWith}}\nShort values. Salary in local currency for ${loc}. ONLY JSON.`, false, 8192);
        setRpt(prev => ({ ...prev, ...p2 }));
        setDeepDiveStatus("done");
      } catch (e2) {
        console.error("Deep dive retry failed:", e2.message);
        setDeepDiveStatus("error");
      }
    }
  }, [ans, qs, rpt, deepDiveStatus]);

  if (showAdmin) return (
    <>
      <style>{CSS}</style>
      <Admin onClose={() => setShowAdmin(false)} />
    </>
  );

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
      {ph==="report" && <Rpt data={rpt} name={ans.name} answers={ans} deepDiveStatus={deepDiveStatus} onRequestDeepDive={genDeepDive}/>}
    </>
  );
}
