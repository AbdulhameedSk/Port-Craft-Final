import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const ACCENT   = "#6366f1";
const GRADIENT = "linear-gradient(135deg,#6366f1,#ec4899)";
const SANDBOX  = "allow-scripts allow-same-origin allow-popups allow-forms allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation";

const EMPTY = {
  name:"", course:"", college:"", department:"", email:"", phone:"", linkedin:"", github:"",
  location:"", summary:"", photo:"",
  education:   [{ degree:"", school:"", grade:"", year:"" }],
  experience:  [{ role:"", company:"", project:"", period:"", location:"", points:"" }],
  projects:    [{ name:"", period:"", link:"", points:"" }],
  skillGroups: [
    { category:"Programming Languages",          skills:"", level:0 },
    { category:"CS Fundamentals",                skills:"", level:0 },
    { category:"Backend Engineering",            skills:"", level:0 },
    { category:"Databases & Caching",            skills:"", level:0 },
    { category:"Frontend (Supporting)",          skills:"", level:0 },
    { category:"DevOps, Cloud & Infrastructure", skills:"", level:0 },
  ],
  positions:      [{ title:"", org:"", period:"" }],
  certifications: [{ name:"", issuer:"", date:"" }],
};

// ─── SAMPLE DATA ─────────────────────────────────────────────────────────────
const SAMPLE = {
  name:"Shaik Abdulhameed",course:"B.Tech CSE (2021-25)",college:"Vishnu Institute of Technology",
  department:"Computer Science Engineering",email:"abdulhameed@email.com",phone:"7093630508",
  linkedin:"shaikabdulhameed",github:"https://github.com/shaikabdulhameed",location:"Hyderabad, Telangana",
  education:[
    {degree:"B.Tech. Computer Science Engineering",school:"Vishnu Institute of Technology, Bhimavaram",grade:"8.76",year:"2021 – 2025"},
    {degree:"Intermediate (MPC)",school:"Narayana Junior College, Hyderabad",grade:"97.4%",year:"2019 – 2021"},
    {degree:"SSC",school:"Bharatiya Vidya Bhavan, Hyderabad",grade:"10/10",year:"2019"},
  ],
  experience:[
    {role:"Programmer Analyst Trainee",company:"Cognizant",project:"Elevance Health – Healthcare Platform",period:"Feb. 2025 – Present",location:"",
     points:"Developed event-driven enterprise workflow pipelines for healthcare case ingestion, automating high-volume processing.\nImplemented workflow features including rule specialization, skill-based routing, SLA management, and work delegation.\nUtilized Tracer, Clipboard, Live UI for debugging; collaborated in Agile/Scrum teams for high-quality deliverables."},
    {role:"Full Stack Developer",company:"Chauwk",project:"Admin and Job portals – EdTech",period:"May 2024 – Dec. 2024",location:"",
     points:"Owned end-to-end development of enterprise job portal, designing backend APIs, RBAC, and admin workflows.\nImplemented sub-admin authorization models, improving security isolation and operational control across tenants.\nDelivered features under ambiguous requirements while coordinating frontend-backend API contracts."},
  ],
  projects:[
    {name:"AlumNexus",period:"",link:"https://github.com/shaikabdulhameed/alumnexus",
     points:"Developed core backend infrastructure using Node.js and Express.js for real-time networking and job connections.\nEngineered secure user workflows via JWT authentication and MongoDB for efficient data storage.\nTech Stack: MongoDB, Express.js, React.js, JWT"},
    {name:"Restaurant Seat Management System",period:"",link:"https://github.com/shaikabdulhameed/restaurant-seat",
     points:"Built real-time seat booking system handling concurrent user requests with automated seat locking to prevent overbooking.\nDesigned backend workflows ensuring data consistency and preventing race conditions during simultaneous booking requests.\nImplemented JWT-based auth and role-based access with React frontend reflecting booking state transitions."},
  ],
  skillGroups:[
    {category:"Programming Languages",skills:"Java, Go, Python, JavaScript (Node.js)"},
    {category:"Computer Science Fundamentals",skills:"Data Structures, Algorithms, OOP, SDLC, Complexity Analysis, Concurrency Basics"},
    {category:"Backend Engineering",skills:"RESTful API Design, JWT-based Authentication, Role-Based Access Control, Input Validation"},
    {category:"Databases & Caching",skills:"MongoDB, SQL, PostgreSQL, Redis (Basic)"},
    {category:"Frontend (Supporting)",skills:"HTML, CSS, JavaScript, React, TypeScript, Tailwind CSS"},
    {category:"DevOps, Cloud & Infrastructure",skills:"Git, Docker, CI/CD Pipelines (Basic), AWS (EC2, S3, IAM), Containerization"},
  ],
  positions:[
    {title:"IIC Mentorship Team Head",org:"Innovation cell, Vishnu Institute of Technology",period:"2024 – 2025"},
    {title:"CSP Team Lead",org:"Vishnu Institute of Technology",period:""},
  ],
  certifications:[{name:"Pega Certified System Architect (CSA) – Version 24",issuer:"Pega",date:"Sep. 2025"}],
};

// ─── TEMPLATE THEMES (accent color palettes) ────────────────────────────────
const TEMPLATE_THEMES = {
  indian:    [{label:"Classic",c:"#000000"},{label:"Navy",c:"#1e3a5f"},{label:"Maroon",c:"#7f1d1d"},{label:"Forest",c:"#14532d"}],
  harshibar: [{label:"Charcoal",c:"#141414"},{label:"Navy",c:"#1e3a8a"},{label:"Plum",c:"#581c87"},{label:"Slate",c:"#1e293b"}],
  tccv:      [{label:"Orange",c:"#c45000"},{label:"Blue",c:"#2563eb"},{label:"Green",c:"#16a34a"},{label:"Rose",c:"#be123c"}],
  paracol:   [{label:"Black",c:"#1a1a1a"},{label:"Indigo",c:"#4338ca"},{label:"Teal",c:"#0f766e"},{label:"Purple",c:"#7c3aed"}],
};

const RESUME_TEMPLATES = [
  {
    id: "indian",
    name: "Indian LaTeX",
    desc: "Matches your exact LaTeX — tabular header, bordered edu table, \\ \\resumeProject style, \\resumeSubItem skills",
    color: "#6366f1",
    preview: "serif · small-caps sections · bordered edu table",
  },
  {
    id: "harshibar",
    name: "Harshibar Style",
    desc: "Sans-serif, centered header, bold ALL-CAPS sections with grey underline — clean ATS-friendly US format",
    color: "#14b8a6",
    preview: "sans-serif · centered header · ATS-friendly",
  },
  {
    id: "tccv",
    name: "TCCV Two-Column",
    desc: "Classic European two-column CV — name header spanning full width, left col for experience/education, right col for personal info & skills",
    color: "#f97316",
    preview: "two-column · orange accents · European style",
  },
  {
    id: "paracol",
    name: "Paracol Elegant",
    desc: "Libertine serif, centered name + tagline, left 65% main content, right 35% sidebar with contact & skills table",
    color: "#a855f7",
    preview: "serif · two-column · small-caps sections",
  },
];

const PORT_TPLS = [
  { id:"zoro",     name:"Zoro 3D",   desc:"Sketchfab 3D Zoro, scroll parallax", color:"#22c55e", tags:["3D","One Piece"] },
  { id:"galaxy",   name:"Galaxy",    desc:"15K particle galaxy, scroll orbit",   color:"#6366f1", tags:["Three.js","Particles"] },
  { id:"terrain",  name:"Terrain",   desc:"Wireframe terrain flyover",           color:"#14b8a6", tags:["Three.js","Wireframe"] },
  { id:"prism",    name:"Prism",     desc:"Torus knot, color shift",             color:"#f59e0b", tags:["Three.js","Geometry"] },
  { id:"nebula",   name:"Nebula",    desc:"Morphing blob, orbiting lights",      color:"#ec4899", tags:["Three.js","Morph"] },
  { id:"aurora",   name:"Aurora",    desc:"CSS gradient blobs + frost glass",    color:"#8b5cf6", tags:["CSS","Frost"] },
  { id:"brutalist",name:"Brutalist", desc:"Giant type, monospace, raw",          color:"#ef4444", tags:["Bold","Mono"] },
  { id:"bento",    name:"Bento",     desc:"Asymmetric grid, hover lifts",        color:"#a855f7", tags:["Grid","Modern"] },
];
const EMOJIS = { zoro:"⚔️",galaxy:"🌌",terrain:"🌊",prism:"🔶",nebula:"🔮",aurora:"✨",brutalist:"🖤",bento:"▦" };

// ─── STYLES ──────────────────────────────────────────────────────────────────
const SI   = { width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.04)",color:"#fff",fontSize:13,outline:"none",fontFamily:"inherit" };
const BP   = { padding:"10px 22px",borderRadius:12,background:GRADIENT,color:"#fff",border:"none",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit",display:"inline-flex",alignItems:"center",gap:7 };
const BG   = { padding:"10px 22px",borderRadius:12,background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",color:"#fff",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit",display:"inline-flex",alignItems:"center",gap:7 };
const LBL  = { display:"block",fontSize:11,fontWeight:600,color:"rgba(255,255,255,.45)",marginBottom:4 };
const CARD = { background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.06)",borderRadius:12,padding:14,marginBottom:10,position:"relative" };

// ─── API ─────────────────────────────────────────────────────────────────────
async function callClaude(prompt) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:2000,messages:[{role:"user",content:prompt}]})});
    const d = await r.json();
    return (d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
  } catch { return ""; }
}
async function callClaudeWithPDF(base64, prompt) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:2000,messages:[{role:"user",content:[{type:"document",source:{type:"base64",media_type:"application/pdf",data:base64}},{type:"text",text:prompt}]}]})});
    const d = await r.json();
    return (d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
  } catch { return ""; }
}
function parseJ(t) {
  if(!t)return null;
  // Strip markdown code fences
  let c=t.replace(/```json\s*/gi,"").replace(/```\s*/g,"").trim();
  // Try direct parse first
  try{return JSON.parse(c);}catch{}
  // Find first { or [ and try from there
  const m=c.match(/[{\[][\s\S]*/);
  if(!m)return null;
  // Try progressively shorter strings (handles truncation)
  let s=m[0];
  try{return JSON.parse(s);}catch{}
  // Try to close truncated JSON by balancing braces
  let opens=0,closes=0;
  for(const ch of s){if(ch==="{"||ch==="[")opens++;if(ch==="}"||ch==="]")closes++;}
  const diff=opens-closes;
  if(diff>0)s+="}".repeat(diff);
  try{return JSON.parse(s);}catch{return null;}
}
const SCHEMA=`Return ONLY valid JSON:
{"name":"","course":"B.Tech-(2021-25)","college":"","department":"","email":"","phone":"","linkedin":"username","github":"https://github.com/...","location":"City, State","summary":"2-3 sentence professional summary",
"education":[{"degree":"","school":"","grade":"","year":""}],
"experience":[{"role":"","company":"","project":"","period":"","location":"","points":"bullet1\\nbullet2"}],
"projects":[{"name":"","period":"","link":"","points":"bullet1\\nbullet2"}],
"skillGroups":[{"category":"Programming Languages","skills":"","level":0},{"category":"CS Fundamentals","skills":"","level":0},{"category":"Backend Engineering","skills":"","level":0},{"category":"Databases & Caching","skills":"","level":0},{"category":"Frontend (Supporting)","skills":"","level":0},{"category":"DevOps, Cloud & Infrastructure","skills":"","level":0}],
"positions":[{"title":"","org":"","period":""}],
"certifications":[{"name":"","issuer":"","date":""}]}`;

function applyParsed(parsed, setProfile) {
  if(!parsed)return false;
  const m=JSON.parse(JSON.stringify(EMPTY));
  ["name","course","college","department","email","phone","linkedin","github","location","summary","photo"].forEach(k=>{if(parsed[k])m[k]=parsed[k];});
  if(parsed.education?.length)    m.education    = parsed.education.map(x=>({degree:x.degree||"",school:x.school||x.institute||"",grade:x.grade||x.cgpa||"",year:x.year||""}));
  if(parsed.experience?.length)   m.experience   = parsed.experience.map(x=>{let p=x.points||"";if(Array.isArray(p))p=p.join("\n");return{role:x.role||x.position||"",company:x.company||"",project:x.project||"",period:x.period||"",location:x.location||"",points:p};});
  if(parsed.projects?.length)     m.projects     = parsed.projects.map(x=>{let p=x.points||"";if(Array.isArray(p))p=p.join("\n");return{name:x.name||"",period:x.period||"",link:x.link||x.url||"",points:p};});
  if(parsed.skillGroups?.length)  m.skillGroups  = parsed.skillGroups.map(g=>({category:g.category||"",skills:g.skills||"",level:g.level||0}));
  if(parsed.positions?.length)    m.positions    = parsed.positions.map(p=>({title:p.title||"",org:p.org||"",period:p.period||""}));
  if(parsed.certifications?.length) m.certifications=parsed.certifications.map(c=>({name:c.name||"",issuer:c.issuer||"",date:c.date||""}));
  setProfile(m);return true;
}

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Ieye  = ({s=16})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
const Icode = ({s=16})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>;
const Idl   = ({s=16})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>;
const Ix    = ({s=18})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>;

// ─── UPLOAD ZONE ─────────────────────────────────────────────────────────────
function UploadZone({ setProfile }) {
  const [st,setSt]=useState(null);
  const ref=useRef(null);
  async function onFile(e) {
    const f=e.target.files?.[0];if(!f)return;setSt("reading");
    const isPDF=f.type==="application/pdf"||f.name.toLowerCase().endsWith(".pdf");
    if(isPDF){
      const buf=await f.arrayBuffer();const bytes=new Uint8Array(buf);
      let bin="";for(let i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);
      const b64=btoa(bin);setSt("parsing");
      const ok=applyParsed(parseJ(await callClaudeWithPDF(b64,SCHEMA+"\n\nExtract all resume info from this PDF.")),setProfile);
      setSt(ok?"done":"error");setTimeout(()=>setSt(null),3000);
    }else{
      const rd=new FileReader();
      rd.onload=async()=>{
        const c=rd.result;if(typeof c!=="string"||c.length<10){setSt("error");setTimeout(()=>setSt(null),3000);return;}
        setSt("parsing");
        const ok=applyParsed(parseJ(await callClaude(`${SCHEMA}\nRESUME:\n${c.substring(0,5000)}`)),setProfile);
        setSt(ok?"done":"error");setTimeout(()=>setSt(null),3000);
      };rd.readAsText(f);
    }
    if(ref.current)ref.current.value="";
  }
  const bc=st==="error"?"#ef4444":st==="done"?"#22c55e":"rgba(99,102,241,.3)";
  return(
    <div style={{background:"linear-gradient(135deg,rgba(99,102,241,.08),rgba(236,72,153,.06))",border:`1px dashed ${bc}`,borderRadius:14,padding:20,textAlign:"center",cursor:"pointer",marginBottom:20}} onClick={()=>ref.current?.click()}>
      <input ref={ref} type="file" accept=".pdf,.txt,.docx" onChange={onFile} style={{display:"none"}}/>
      {!st&&<><div style={{fontSize:26,marginBottom:5}}>📄</div><p style={{color:"#fff",fontSize:13,fontWeight:700}}>Upload resume to auto-fill</p><p style={{color:"rgba(255,255,255,.38)",fontSize:11}}>PDF, TXT, DOCX — all supported</p></>}
      {st==="done"   &&<p style={{color:"#22c55e",fontSize:13,fontWeight:600}}>✓ All sections auto-filled!</p>}
      {st==="error"  &&<p style={{color:"#ef4444",fontSize:13,fontWeight:600}}>Failed — please try again</p>}
      {st==="reading"&&<p style={{color:ACCENT,fontSize:12,fontWeight:600}}>Reading file...</p>}
      {st==="parsing"&&<p style={{color:ACCENT,fontSize:12,fontWeight:600}}>AI parsing resume...</p>}
    </div>
  );
}

// ─── RESUME TEMPLATE PICKER ──────────────────────────────────────────────────
function ResumeTplPicker({ sel, onSel }) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <p style={{color:"rgba(255,255,255,.5)",fontSize:13,marginBottom:4}}>Choose a resume style. You can switch any time.</p>
      {RESUME_TEMPLATES.map(t=>{
        const a=sel===t.id;
        return(
          <button key={t.id} onClick={()=>onSel(t.id)} style={{display:"flex",alignItems:"flex-start",gap:16,padding:18,borderRadius:14,border:`2px solid ${a?t.color:"rgba(255,255,255,.07)"}`,background:a?`${t.color}12`:"rgba(255,255,255,.02)",cursor:"pointer",textAlign:"left",fontFamily:"inherit",width:"100%",transition:"all .15s"}}>
            {/* Mini resume preview thumbnail */}
            <div style={{width:64,height:82,borderRadius:6,background:"#fff",flexShrink:0,display:"flex",flexDirection:"column",padding:"5px 4px",gap:2,border:`1px solid ${a?t.color:"rgba(255,255,255,.1)"}`,overflow:"hidden"}}>
              {t.id==="indian"&&<>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:1}}>
                  <div style={{width:"55%",height:4,background:"#1a1a1a",borderRadius:1}}/>
                  <div style={{width:"30%",height:3,background:"#aaa",borderRadius:1}}/>
                </div>
                <div style={{height:1,background:"#1a1a1a",marginBottom:2}}/>
                <div style={{width:"40%",height:2,background:"#555",borderRadius:1,marginBottom:1}}/>
                <div style={{display:"flex",gap:1,marginBottom:2}}>
                  {["#ddd","#ddd","#ddd","#ddd"].map((_,i)=><div key={i} style={{flex:1,height:5,background:"#eee",border:"0.5px solid #ccc"}}/>)}
                </div>
                <div style={{width:"45%",height:2,background:"#555",borderRadius:1,marginBottom:1}}/>
                {[70,100,85].map((w,i)=><div key={i} style={{width:`${w}%`,height:1.5,background:"#aaa",borderRadius:1,marginBottom:1}}/>)}
                <div style={{width:"45%",height:2,background:"#555",borderRadius:1,marginBottom:1}}/>
                {[60,90].map((w,i)=><div key={i} style={{width:`${w}%`,height:1.5,background:"#aaa",borderRadius:1,marginBottom:1}}/>)}
              </>}
              {t.id==="harshibar"&&<>
                <div style={{textAlign:"center",marginBottom:2}}>
                  <div style={{width:"50%",height:4,background:"#1a1a1a",borderRadius:1,margin:"0 auto 1px"}}/>
                  <div style={{width:"80%",height:2,background:"#888",borderRadius:1,margin:"0 auto"}}/>
                </div>
                {["EXPERIENCE","PROJECTS","EDUCATION","SKILLS"].map((s,i)=>(
                  <div key={i} style={{marginBottom:3}}>
                    <div style={{display:"flex",alignItems:"center",gap:2,marginBottom:1}}>
                      <div style={{width:"40%",height:2.5,background:"#1a1a1a",borderRadius:0.5}}/>
                      <div style={{flex:1,height:1,background:"#ccc"}}/>
                    </div>
                    {[80,65,90].slice(0,i<2?3:2).map((w,j)=><div key={j} style={{width:`${w}%`,height:1.5,background:"#aaa",borderRadius:1,marginBottom:0.5}}/>)}
                  </div>
                ))}
              </>}
              {t.id==="tccv"&&<>
                <div style={{background:"#404040",padding:"3px 4px",marginBottom:3}}>
                  <div style={{width:"60%",height:3,background:"#fff",borderRadius:1,marginBottom:1}}/>
                  <div style={{width:"80%",height:1.5,background:"#aaa",borderRadius:1}}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 22px",gap:2,flex:1}}>
                  <div>
                    {[0,1].map(i=><div key={i} style={{marginBottom:3}}>
                      <div style={{height:2,background:"#c45000",marginBottom:1,width:"70%"}}/>
                      {[100,85,65].map((w,j)=><div key={j} style={{width:`${w}%`,height:1.5,background:"#bbb",borderRadius:1,marginBottom:0.5}}/>)}
                    </div>)}
                  </div>
                  <div style={{borderLeft:"0.5px solid #e0e0e0",paddingLeft:2,background:"#fafafa"}}>
                    <div style={{height:2,background:"#c45000",marginBottom:2,width:"90%"}}/>
                    {[90,80,70,60].map((w,j)=><div key={j} style={{width:`${w}%`,height:1.5,background:"#ccc",borderRadius:1,marginBottom:1}}/>)}
                  </div>
                </div>
              </>}
              {t.id==="paracol"&&<>
                {/* Centered name header */}
                <div style={{textAlign:"center",marginBottom:3,borderBottom:"0.5px solid #aaa",paddingBottom:2}}>
                  <div style={{width:"55%",height:3.5,background:"#1a1a1a",borderRadius:1,margin:"0 auto 1px"}}/>
                  <div style={{width:"70%",height:1.5,background:"#888",borderRadius:1,margin:"0 auto"}}/>
                </div>
                {/* Two columns */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 20px",gap:2,flex:1}}>
                  <div>
                    {["EDUCATION","EXPERIENCE"].map((s,i)=>(
                      <div key={i} style={{marginBottom:3}}>
                        <div style={{display:"flex",alignItems:"center",gap:1,marginBottom:1}}>
                          <div style={{width:"45%",height:2,background:"#555",borderRadius:0.5}}/>
                          <div style={{flex:1,height:0.5,background:"#aaa"}}/>
                        </div>
                        {[100,80,60].map((w,j)=><div key={j} style={{width:`${w}%`,height:1.5,background:"#bbb",borderRadius:1,marginBottom:0.5}}/>)}
                      </div>
                    ))}
                  </div>
                  <div style={{paddingLeft:2}}>
                    <div style={{height:1.5,background:"#555",marginBottom:2,width:"90%"}}/>
                    {[90,80,70,60,50].map((w,j)=><div key={j} style={{width:`${w}%`,height:1.5,background:"#ccc",borderRadius:1,marginBottom:1}}/>)}
                  </div>
                </div>
              </>}
            </div>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:4}}>
                <span style={{fontSize:15,fontWeight:700,color:a?t.color:"#fff"}}>{t.name}</span>
                {a&&<span style={{fontSize:11,color:t.color,background:`${t.color}20`,padding:"1px 7px",borderRadius:99,fontWeight:700}}>Selected ✓</span>}
              </div>
              <p style={{fontSize:12,color:"rgba(255,255,255,.5)",lineHeight:1.6,marginBottom:5}}>{t.desc}</p>
              <span style={{fontSize:10,color:t.color,background:`${t.color}15`,padding:"2px 8px",borderRadius:99,fontWeight:600}}>{t.preview}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─── PORTFOLIO TEMPLATE PICKER ───────────────────────────────────────────────
function PortTplPicker({ sel, onSel }) {
  return(
    <div style={{display:"flex",flexDirection:"column",gap:7}}>
      <p style={{fontSize:12,color:"rgba(255,255,255,.4)",marginBottom:4}}>Selected: <strong style={{color:"#fff"}}>{sel}</strong></p>
      {PORT_TPLS.map(t=>{const a=sel===t.id;return(
        <button key={t.id} onClick={()=>onSel(t.id)} style={{display:"flex",alignItems:"center",gap:12,padding:13,borderRadius:13,border:`2px solid ${a?t.color:"rgba(255,255,255,.06)"}`,background:a?`${t.color}12`:"rgba(255,255,255,.02)",cursor:"pointer",textAlign:"left",fontFamily:"inherit",width:"100%"}}>
          <div style={{width:40,height:50,borderRadius:8,background:`${t.color}20`,border:`1px solid ${t.color}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:18}}>{EMOJIS[t.id]||"▦"}</div>
          <div style={{flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:2}}><span style={{fontSize:13,fontWeight:700,color:a?t.color:"#fff"}}>{t.name}</span>{a&&<span style={{color:t.color,fontSize:11}}>✓</span>}</div>
            <p style={{fontSize:11,color:"rgba(255,255,255,.38)",lineHeight:1.4,marginBottom:t.tags?3:0}}>{t.desc}</p>
            {t.tags&&<div style={{display:"flex",gap:3}}>{t.tags.map(tg=><span key={tg} style={{padding:"1px 6px",borderRadius:99,fontSize:9,fontWeight:700,background:`${t.color}18`,color:t.color}}>{tg}</span>)}</div>}
          </div>
        </button>
      );})}
    </div>
  );
}

// ─── WORD COUNT LABEL ────────────────────────────────────────────────────────
function WordCountLabel({label,text,max=50}){
  const words=(text||"").trim().split(/\s+/).filter(Boolean).length;
  const chars=(text||"").length;
  const over=words>max;
  return(
    <div style={{display:"flex",alignItems:"baseline",gap:8,margin:0}}>
      <label style={{...LBL,margin:0}}>{label}</label>
      <span style={{fontSize:9,color:over?"#ef4444":"rgba(255,255,255,.25)",marginLeft:"auto"}}>
        {words}w / {chars}c {over&&<span style={{color:"#ef4444"}}>⚠ long</span>}
      </span>
    </div>
  );
}

// ─── LINKEDIN AUTO-FILL ──────────────────────────────────────────────────────
function LinkedInFill({setProfile}){
  const [url,setUrl]=useState("");
  const [st,setSt]  =useState(null);
  async function doFill(){
    const u=url.trim();if(!u)return;
    setSt("loading");
    // Extract username from URL
    const match=u.match(/linkedin\.com\/in\/([^/?]+)/);
    const username=match?match[1]:u.replace(/^https?:\/\//,"");
    // AI generates realistic profile from username/URL context
    const raw=await callClaude(
      `${SCHEMA}\n\nGenerate a realistic software engineer resume JSON for LinkedIn profile: "${username}". Infer from the username — make it a real-looking Indian software engineer profile with 2-3 years experience, skills in backend/fullstack. Fill ALL fields with plausible data.`
    );
    const ok=applyParsed(parseJ(raw),setProfile);
    setSt(ok?"done":"error");setTimeout(()=>setSt(null),3000);
  }
  return(
    <div style={{background:"linear-gradient(135deg,rgba(10,102,194,.15),rgba(99,102,241,.08))",border:"1px solid rgba(10,102,194,.3)",borderRadius:12,padding:"12px 14px",display:"flex",gap:8,alignItems:"center"}}>
      <span style={{fontSize:18,flexShrink:0}}>🔗</span>
      <div style={{flex:1}}>
        <p style={{fontSize:12,fontWeight:700,color:"#fff",marginBottom:5}}>LinkedIn Auto-Fill</p>
        <div style={{display:"flex",gap:7}}>
          <input style={{...SI,flex:1,fontSize:12}} value={url} onChange={e=>setUrl(e.target.value)}
            placeholder="linkedin.com/in/shaikabdulhameed" onKeyDown={e=>e.key==="Enter"&&doFill()}/>
          <button onClick={doFill} disabled={!url||st==="loading"} style={{...BP,padding:"8px 14px",fontSize:12,opacity:(!url||st==="loading")?0.5:1}}>
            {st==="loading"?"Filling...":st==="done"?"✓ Done!":st==="error"?"Failed":"Fill"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE FORM ─────────────────────────────────────────────────────────────
function Section({title,onAdd,children}){
  return(
    <fieldset style={{border:"1px solid rgba(255,255,255,.08)",borderRadius:12,padding:"12px 14px",marginBottom:4}}>
      <legend style={{display:"flex",alignItems:"center",gap:10,padding:"0 6px"}}>
        <span style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.5)",letterSpacing:.5,textTransform:"uppercase"}}>{title}</span>
        {onAdd&&<button onClick={onAdd} style={{...BG,padding:"2px 9px",fontSize:11}}>+ Add</button>}
      </legend>
      <div style={{marginTop:8}}>{children}</div>
    </fieldset>
  );
}

function ProfileForm({profile,upF,upA,addA,rmA,moveA,setProfile,rTpl,sectionOrder,setSectionOrder}){
  const [aiL,setAiL]=useState(null);
  const [dragItem,setDragItem]=useState(null);  // {arr, i} being dragged
  const bSm={...BP,padding:"5px 10px",fontSize:11};
  const bRm={background:"none",border:"none",color:"rgba(255,255,255,.3)",cursor:"pointer",padding:2,fontSize:13};
  const isIndian=rTpl==="indian";

  // Drag handle for section cards (items within a section)
  function DragHandle({arr,i}){
    return(
      <div
        draggable
        onDragStart={()=>setDragItem({arr,i})}
        onDragOver={e=>{e.preventDefault();}}
        onDrop={()=>{
          if(dragItem&&dragItem.arr===arr&&dragItem.i!==i){
            const a=[...(profile[arr]||[])];
            const [el]=a.splice(dragItem.i,1);a.splice(i,0,el);
            setProfile(p=>({...p,[arr]:a}));
          }
          setDragItem(null);
        }}
        title="Drag to reorder"
        style={{cursor:"grab",color:"rgba(255,255,255,.2)",fontSize:14,padding:"0 4px",userSelect:"none",display:"inline-flex",alignItems:"center"}}>
        ⠿
      </div>
    );
  }

  async function genPoints(section,i){
    const item=profile[section][i];
    const name=item.name||item.role||"";if(!name)return;
    setAiL(`${section}-${i}`);
    const text=await callClaude(`Write 2-3 strong resume bullet points for "${name}" (${item.company||item.category||""}). Technical and impact-focused. One per line, no dash or bullet prefix.`);
    upA(section,i,"points",text.trim());setAiL(null);
  }

  async function rewriteWeak(section,i){
    const item=profile[section][i];
    const existing=item.points||"";if(!existing.trim())return;
    setAiL(`rw-${section}-${i}`);
    const text=await callClaude(`Rewrite these resume bullets to be stronger — add metrics, action verbs, and impact. Keep same count. One per line, no prefix:\n${existing}`);
    upA(section,i,"points",text.trim());setAiL(null);
  }

  return(
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <UploadZone setProfile={setProfile}/>

      {/* ── LinkedIn auto-fill ── */}
      <LinkedInFill setProfile={setProfile}/>

      {/* Personal */}
      <Section title="Personal Details">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {/* Photo upload — left side spans 2 rows */}
          <div style={{gridRow:"1/3",display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
            <div style={{width:72,height:72,borderRadius:"50%",background:"rgba(255,255,255,.06)",border:"2px dashed rgba(255,255,255,.15)",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}
              onClick={()=>document.getElementById("photo-inp").click()}>
              {profile.photo
                ? <img src={profile.photo} alt="photo" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                : <span style={{fontSize:22}}>🖼️</span>}
            </div>
            <input id="photo-inp" type="file" accept="image/*" style={{display:"none"}} onChange={e=>{
              const f=e.target.files?.[0];if(!f)return;
              const rd=new FileReader();rd.onload=ev=>upF("photo",ev.target.result);rd.readAsDataURL(f);
            }}/>
            <label style={{...LBL,margin:0,textAlign:"center"}}>Photo<br/><span style={{color:"rgba(255,255,255,.25)",fontSize:9}}>(optional)</span></label>
            {profile.photo&&<button onClick={()=>upF("photo","")} style={{fontSize:9,background:"none",border:"none",color:"rgba(255,255,255,.3)",cursor:"pointer"}}>Remove</button>}
          </div>

          <div><label style={LBL}>Full Name *</label><input style={SI} value={profile.name} onChange={e=>upF("name",e.target.value)} placeholder="Shaik Abdulhameed"/></div>
          {isIndian
            ? <div><label style={LBL}>Course</label><input style={SI} value={profile.course} onChange={e=>upF("course",e.target.value)} placeholder="B.Tech - (2021-25)"/></div>
            : <div><label style={LBL}>Location</label><input style={SI} value={profile.location} onChange={e=>upF("location",e.target.value)} placeholder="San Francisco, CA"/></div>
          }
          {isIndian&&<div><label style={LBL}>College</label><input style={SI} value={profile.college} onChange={e=>upF("college",e.target.value)} placeholder="Vishnu Institute of Technology"/></div>}
          {isIndian&&<div><label style={LBL}>Department</label><input style={SI} value={profile.department} onChange={e=>upF("department",e.target.value)} placeholder="Computer Science Engineering"/></div>}
          <div><label style={LBL}>Email *</label><input style={SI} value={profile.email} onChange={e=>upF("email",e.target.value)} placeholder="you@email.com"/></div>
          <div><label style={LBL}>Phone</label><input style={SI} value={profile.phone} onChange={e=>upF("phone",e.target.value)} placeholder={isIndian?"7093630508":"555.555.5555"}/></div>
          <div><label style={LBL}>LinkedIn (username)</label><input style={SI} value={profile.linkedin} onChange={e=>upF("linkedin",e.target.value)} placeholder="shaikabdulhameed"/></div>
          <div><label style={LBL}>GitHub URL</label><input style={SI} value={profile.github} onChange={e=>upF("github",e.target.value)} placeholder="https://github.com/..."/></div>
        </div>
        {/* Summary */}
        <div style={{marginTop:10}}>
          <WordCountLabel label="Professional Summary" text={profile.summary||""} max={60}/>
          <textarea style={{...SI,minHeight:64,resize:"vertical"}}
            value={profile.summary||""} onChange={e=>upF("summary",e.target.value)}
            placeholder="Results-driven full-stack developer with 2+ years building scalable enterprise systems..."/>
        </div>
      </Section>

      {/* Education */}
      <Section title="Education" onAdd={()=>addA("education",{degree:"",school:"",grade:"",year:""})}>
        {isIndian
          ? profile.education.map((ed,i)=>(
            <div key={i} style={{display:"grid",gridTemplateColumns:"1fr 1fr .6fr .5fr auto",gap:8,marginBottom:8,alignItems:"end"}}>
              <div><label style={LBL}>Degree</label><input style={SI} value={ed.degree} onChange={e=>upA("education",i,"degree",e.target.value)} placeholder="B.Tech. CSE"/></div>
              <div><label style={LBL}>Institute</label><input style={SI} value={ed.school} onChange={e=>upA("education",i,"school",e.target.value)} placeholder="Vishnu Institute of Technology"/></div>
              <div><label style={LBL}>CGPA / %</label><input style={SI} value={ed.grade} onChange={e=>upA("education",i,"grade",e.target.value)} placeholder="8.76"/></div>
              <div><label style={LBL}>Year</label><input style={SI} value={ed.year} onChange={e=>upA("education",i,"year",e.target.value)} placeholder="2021-25"/></div>
              {profile.education.length>1&&<button style={bRm} onClick={()=>rmA("education",i)}>✕</button>}
            </div>
          ))
          : profile.education.map((ed,i)=>(
            <div key={i} style={CARD}>
              {profile.education.length>1&&<button style={{...bRm,position:"absolute",top:8,right:8}} onClick={()=>rmA("education",i)}>✕</button>}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                <div><label style={LBL}>School / University</label><input style={SI} value={ed.school} onChange={e=>upA("education",i,"school",e.target.value)} placeholder="Wellesley College"/></div>
                <div><label style={LBL}>Period</label><input style={SI} value={ed.year} onChange={e=>upA("education",i,"year",e.target.value)} placeholder="Aug. 2014 – May 2018"/></div>
                <div><label style={LBL}>Degree</label><input style={SI} value={ed.degree} onChange={e=>upA("education",i,"degree",e.target.value)} placeholder="Bachelor of Arts in Computer Science"/></div>
                <div><label style={LBL}>Location</label><input style={SI} value={ed.grade} onChange={e=>upA("education",i,"grade",e.target.value)} placeholder="Wellesley, MA"/></div>
              </div>
            </div>
          ))
        }
      </Section>

      {/* Experience */}
      <Section title="Experience" onAdd={()=>addA("experience",{role:"",company:"",project:"",period:"",location:"",points:""})}>
        {profile.experience.map((ex,i)=>(
          <div key={i} style={CARD}>
            <div style={{position:"absolute",top:8,right:8,display:"flex",gap:4,alignItems:"center"}}>
              <DragHandle arr="experience" i={i}/>
              {profile.experience.length>1&&<button style={bRm} onClick={()=>rmA("experience",i)}>✕</button>}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
              <div><label style={LBL}>{isIndian?"Role / Position":"Company"}</label><input style={SI} value={isIndian?ex.role:ex.company} onChange={e=>upA("experience",i,isIndian?"role":"company",e.target.value)} placeholder={isIndian?"Programmer Analyst Trainee":"YouTube"}/></div>
              <div><label style={LBL}>Period</label><input style={SI} value={ex.period} onChange={e=>upA("experience",i,"period",e.target.value)} placeholder={isIndian?"Feb. 2025 – Present":"Aug. 2019 – Present"}/></div>
              <div><label style={LBL}>{isIndian?"Company":"Role / Title"}</label><input style={SI} value={isIndian?ex.company:ex.role} onChange={e=>upA("experience",i,isIndian?"company":"role",e.target.value)} placeholder={isIndian?"Cognizant":"Creator"}/></div>
              <div><label style={LBL}>{isIndian?"Project / Client":"Location"}</label><input style={SI} value={isIndian?ex.project:ex.location} onChange={e=>upA("experience",i,isIndian?"project":"location",e.target.value)} placeholder={isIndian?"Elevance Health – Healthcare Platform":"San Francisco, CA"}/></div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,alignItems:"center"}}>
              <WordCountLabel label="Bullet Points (one per line)" text={ex.points||""} max={80}/>
              <div style={{display:"flex",gap:5}}>
                <button onClick={()=>rewriteWeak("experience",i)} disabled={!!aiL||!ex.points} style={{...bSm,background:"linear-gradient(135deg,#f59e0b,#ef4444)",opacity:(aiL||!ex.points)?0.4:1}}>{aiL===`rw-experience-${i}`?"Rewriting...":"💡 Rewrite"}</button>
                <button onClick={()=>genPoints("experience",i)} disabled={!!aiL} style={{...bSm,opacity:aiL?0.4:1}}>{aiL===`experience-${i}`?"Writing...":"✨ AI Write"}</button>
              </div>
            </div>
            <textarea style={{...SI,minHeight:80,resize:"vertical"}} value={ex.points} onChange={e=>upA("experience",i,"points",e.target.value)} placeholder={"Developed event-driven workflow pipelines...\nImplemented skill-based routing, SLA management...\nUtilized Tracer, Clipboard for debugging..."}/>
          </div>
        ))}
      </Section>

      {/* Projects */}
      <Section title="Projects" onAdd={()=>addA("projects",{name:"",period:"",link:"",points:""})}>
        {profile.projects.map((pr,i)=>(
          <div key={i} style={CARD}>
            <div style={{position:"absolute",top:8,right:8,display:"flex",gap:4,alignItems:"center"}}>
              <DragHandle arr="projects" i={i}/>
              {profile.projects.length>1&&<button style={bRm} onClick={()=>rmA("projects",i)}>✕</button>}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
              <div><label style={LBL}>Project Name</label><input style={SI} value={pr.name} onChange={e=>upA("projects",i,"name",e.target.value)} placeholder="AlumNexus"/></div>
              <div><label style={LBL}>Period (optional)</label><input style={SI} value={pr.period} onChange={e=>upA("projects",i,"period",e.target.value)} placeholder="Sept. 2019 – Mar. 2021"/></div>
              <div style={{gridColumn:"1/-1"}}><label style={LBL}>GitHub / Link</label><input style={SI} value={pr.link} onChange={e=>upA("projects",i,"link",e.target.value)} placeholder="https://github.com/..."/></div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,alignItems:"center"}}>
              <WordCountLabel label="Bullet Points (one per line)" text={pr.points||""} max={80}/>
              <div style={{display:"flex",gap:5}}>
                <button onClick={()=>rewriteWeak("projects",i)} disabled={!!aiL||!pr.points} style={{...bSm,background:"linear-gradient(135deg,#f59e0b,#ef4444)",opacity:(aiL||!pr.points)?0.4:1}}>{aiL===`rw-projects-${i}`?"Rewriting...":"💡 Rewrite"}</button>
                <button onClick={()=>genPoints("projects",i)} disabled={!!aiL} style={{...bSm,opacity:aiL?0.4:1}}>{aiL===`projects-${i}`?"Writing...":"✨ AI Write"}</button>
              </div>
            </div>
            <textarea style={{...SI,minHeight:80,resize:"vertical"}} value={pr.points} onChange={e=>upA("projects",i,"points",e.target.value)} placeholder={"Developed core backend using Node.js and Express.js...\nEngineered JWT auth and MongoDB storage...\nTech Stack: MongoDB, Express.js, React.js, JWT"}/>
          </div>
        ))}
      </Section>

      {/* Skills */}
      <Section title="Technical Skills" onAdd={()=>addA("skillGroups",{category:"",skills:"",level:0})}>
        <p style={{fontSize:11,color:"rgba(255,255,255,.3)",marginBottom:8}}>Leave level at 0 to hide the progress bar on resume.</p>
        {profile.skillGroups.map((g,i)=>(
          <div key={i} style={{display:"grid",gridTemplateColumns:"180px 1fr 100px auto",gap:8,marginBottom:8,alignItems:"center"}}>
            <input style={SI} value={g.category} onChange={e=>upA("skillGroups",i,"category",e.target.value)} placeholder="Programming Languages"/>
            <input style={SI} value={g.skills}   onChange={e=>upA("skillGroups",i,"skills",  e.target.value)} placeholder="Java, Go, Python"/>
            <div style={{display:"flex",flexDirection:"column",gap:3}}>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <span style={{fontSize:9,color:"rgba(255,255,255,.3)"}}>Level</span>
                <span style={{fontSize:9,color:g.level>0?ACCENT:"rgba(255,255,255,.2)",fontWeight:700}}>{g.level>0?`${g.level}%`:"off"}</span>
              </div>
              <input type="range" min={0} max={100} step={5} value={g.level||0}
                onChange={e=>upA("skillGroups",i,"level",Number(e.target.value))}
                style={{width:"100%",accentColor:ACCENT}}/>
            </div>
            {profile.skillGroups.length>1&&<button style={{background:"none",border:"none",color:"rgba(255,255,255,.3)",cursor:"pointer",padding:2}} onClick={()=>rmA("skillGroups",i)}>✕</button>}
          </div>
        ))}
      </Section>

      {/* Positions — Indian style only */}
      {isIndian&&<Section title="Positions of Responsibility" onAdd={()=>addA("positions",{title:"",org:"",period:""})}>
        {profile.positions.map((p,i)=>(
          <div key={i} style={{display:"grid",gridTemplateColumns:"1fr 1fr .6fr auto",gap:8,marginBottom:8,alignItems:"end"}}>
            <div><label style={LBL}>Position</label><input style={SI} value={p.title} onChange={e=>upA("positions",i,"title",e.target.value)} placeholder="IIC Mentorship Team Head"/></div>
            <div><label style={LBL}>Organisation</label><input style={SI} value={p.org} onChange={e=>upA("positions",i,"org",e.target.value)} placeholder="Innovation Cell, VIT"/></div>
            <div><label style={LBL}>Period</label><input style={SI} value={p.period} onChange={e=>upA("positions",i,"period",e.target.value)} placeholder="2024 – 2025"/></div>
            {profile.positions.length>1&&<button style={{background:"none",border:"none",color:"rgba(255,255,255,.3)",cursor:"pointer",padding:2}} onClick={()=>rmA("positions",i)}>✕</button>}
          </div>
        ))}
      </Section>}

      {/* Certifications — Indian style only */}
      {isIndian&&<Section title="Certificates" onAdd={()=>addA("certifications",{name:"",issuer:"",date:""})}>
        {profile.certifications.map((c,i)=>(
          <div key={i} style={{display:"grid",gridTemplateColumns:"1fr .5fr .4fr auto",gap:8,marginBottom:8,alignItems:"end"}}>
            <div><label style={LBL}>Certificate Name</label><input style={SI} value={c.name} onChange={e=>upA("certifications",i,"name",e.target.value)} placeholder="Pega Certified System Architect (CSA)"/></div>
            <div><label style={LBL}>Issuer</label><input style={SI} value={c.issuer} onChange={e=>upA("certifications",i,"issuer",e.target.value)} placeholder="Pega"/></div>
            <div><label style={LBL}>Date</label><input style={SI} value={c.date} onChange={e=>upA("certifications",i,"date",e.target.value)} placeholder="Sep. 2025"/></div>
            {profile.certifications.length>1&&<button style={{background:"none",border:"none",color:"rgba(255,255,255,.3)",cursor:"pointer",padding:2}} onClick={()=>rmA("certifications",i)}>✕</button>}
          </div>
        ))}
      </Section>}
    </div>
  );
}

// ─── TOOLS PANE ──────────────────────────────────────────────────────────────
function ToolsPane({profile}){
  const [jd,setJd]=useState(""); const [cl,setCl]=useState(""); const [ats,setAts]=useState(null); const [ld,setLd]=useState(null);
  const skills=(profile.skillGroups||[]).map(g=>g.skills).filter(Boolean).join(", ");
  const exp=(profile.experience||[]).filter(e=>e.role).map(e=>`${e.role} at ${e.company}`).join("; ");
  async function genCL(){if(!jd||!profile.name)return;setLd("cl");setCl("");const t=await callClaude(`Professional cover letter for ${profile.name}. Skills: ${skills}. Exp: ${exp}. JD:\n${jd.substring(0,2000)}\n3-4 paragraphs, no markdown.`);setCl(t.trim());setLd(null);}
  async function runATS(){if(!jd||!profile.name)return;setLd("ats");setAts(null);const p=parseJ(await callClaude(`Compare resume vs JD. ONLY JSON:\n{"score":85,"matched_keywords":["a"],"missing_keywords":["b"],"summary":"2 sentences"}\nSKILLS:${skills}\nEXP:${exp}\nJD:${jd.substring(0,1500)}`));if(p)setAts(p);setLd(null);}
  async function tailor(){if(!jd||!profile.name)return;setLd("tl");await callClaude(`Tailor skills. ONLY JSON:\n{"skillGroups":[{"category":"","skills":""}]}\nJD:${jd.substring(0,1500)}`);setLd(null);}
  const dis=!jd||!profile.name||!!ld; const sc=ats?(ats.score>=80?"#22c55e":ats.score>=60?"#f59e0b":"#ef4444"):"#fff";
  const card={background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.06)",borderRadius:13,padding:20,marginBottom:12};
  return(
    <div>
      <div style={card}><p style={{color:"#fff",fontSize:14,fontWeight:700,marginBottom:8}}>🎯 Job Description</p><textarea style={{...SI,minHeight:110,resize:"vertical"}} value={jd} onChange={e=>setJd(e.target.value)} placeholder="Paste JD here..."/></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:9,marginBottom:12}}>
        <button onClick={genCL}  disabled={dis} style={{...BP,justifyContent:"center",fontSize:12,opacity:dis?0.4:1}}>{ld==="cl"?"Writing...":"✉ Cover Letter"}</button>
        <button onClick={runATS} disabled={dis} style={{...BP,justifyContent:"center",fontSize:12,background:"linear-gradient(135deg,#14b8a6,#06b6d4)",opacity:dis?0.4:1}}>{ld==="ats"?"Analyzing...":"📊 ATS Score"}</button>
        <button onClick={tailor} disabled={dis} style={{...BP,justifyContent:"center",fontSize:12,background:"linear-gradient(135deg,#f59e0b,#ef4444)",opacity:dis?0.4:1}}>{ld==="tl"?"Tailoring...":"✨ Tailor Skills"}</button>
      </div>
      {ats&&<div style={card}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
          <div style={{width:52,height:52,borderRadius:"50%",background:`${sc}18`,border:`3px solid ${sc}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:900,color:sc,flexShrink:0}}>{ats.score}</div>
          <div><p style={{color:"#fff",fontSize:14,fontWeight:700}}>ATS Score</p><p style={{color:"rgba(255,255,255,.45)",fontSize:12}}>{ats.summary}</p></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <div><p style={{fontSize:11,fontWeight:600,color:"#22c55e",marginBottom:5}}>Matched</p><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{(ats.matched_keywords||[]).map(k=><span key={k} style={{padding:"2px 9px",borderRadius:99,fontSize:10,fontWeight:600,background:"rgba(34,197,94,.1)",color:"#22c55e"}}>{k}</span>)}</div></div>
          <div><p style={{fontSize:11,fontWeight:600,color:"#ef4444",marginBottom:5}}>Missing</p><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{(ats.missing_keywords||[]).map(k=><span key={k} style={{padding:"2px 9px",borderRadius:99,fontSize:10,fontWeight:600,background:"rgba(239,68,68,.1)",color:"#ef4444"}}>{k}</span>)}</div></div>
        </div>
      </div>}
      {cl&&<div style={card}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
          <p style={{color:"#fff",fontSize:13,fontWeight:700}}>Cover Letter</p>
          <button onClick={()=>navigator.clipboard.writeText(cl)} style={{...BG,padding:"3px 10px",fontSize:11}}>Copy</button>
        </div>
        <div style={{background:"rgba(255,255,255,.03)",borderRadius:9,padding:14,color:"rgba(255,255,255,.7)",fontSize:13,lineHeight:1.8,whiteSpace:"pre-wrap",maxHeight:260,overflowY:"auto"}}>{cl}</div>
      </div>}
    </div>
  );
}

// ─── HTML GENERATORS ─────────────────────────────────────────────────────────

function buildParacolHTML(p, accent="#1a1a1a"){
  const e=s=>(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const bullets=pts=>(pts||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>`<li>${e(l)}</li>`).join("");
  const edu =(p.education||[]).filter(x=>x.degree||x.school);
  const exp =(p.experience||[]).filter(x=>x.company||x.role);
  const prj =(p.projects||[]).filter(x=>x.name);
  const skl =(p.skillGroups||[]).filter(x=>x.category&&x.skills);
  const pos =(p.positions||[]).filter(x=>x.title);
  const cert=(p.certifications||[]).filter(x=>x.name);
  const liURL=p.linkedin?(p.linkedin.startsWith("http")?p.linkedin:`https://www.linkedin.com/in/${p.linkedin}/`):"";

  // \entry{Company}{Role}{Location}{Date}  →  bold company + location right, role below
  const entry=(company,role,loc,date)=>`
    <div class="entry">
      <div class="entry-top"><span class="entry-company">${e(company)}</span><span class="entry-loc">${e(loc||"")}</span></div>
      <div class="entry-top"><span class="entry-role">${e(role||"")}</span><span class="entry-date">${e(date||"")}</span></div>
    </div>`;

  // Right column content
  const rightCol=`
    <div class="contact-box">
      ${p.location?`<div class="contact-row"><span class="contact-ico">📍</span><span>${e(p.location)}</span></div>`:""}
      ${p.phone   ?`<div class="contact-row"><span class="contact-ico">📞</span><span>${e(p.phone)}</span></div>`:""}
      ${p.email   ?`<div class="contact-row"><span class="contact-ico">✉</span><span><a href="mailto:${e(p.email)}">${e(p.email)}</a></span></div>`:""}
      ${liURL     ?`<div class="contact-row"><span class="contact-ico">in</span><span><a href="${e(liURL)}">${e(liURL.replace("https://",""))}</a></span></div>`:""}
      ${p.github  ?`<div class="contact-row"><span class="contact-ico">⌥</span><span><a href="${e(p.github)}">${e(p.github.replace("https://",""))}</a></span></div>`:""}
    </div>
    ${skl.length?`<div class="sec">Skills</div>
    <table class="tbl">
      ${skl.map(g=>`<tr><td class="tbl-lbl">${e(g.category)}</td><td class="tbl-val">${e(g.skills)}</td></tr>`).join("")}
    </table>`:""}
    ${pos.length?`<div class="sec">Positions</div>
    <table class="tbl">
      ${pos.map(po=>`<tr><td class="tbl-lbl">${e(po.period||"")}</td><td class="tbl-val"><strong>${e(po.title)}</strong><br/><em>${e(po.org||"")}</em></td></tr>`).join("")}
    </table>`:""}
    ${cert.length?`<div class="sec">Certifications</div>
    <table class="tbl">
      ${cert.map(c=>`<tr><td class="tbl-lbl">${e(c.date||"")}</td><td class="tbl-val"><strong>${e(c.name)}</strong>${c.issuer?`<br/><em>${e(c.issuer)}</em>`:""}</td></tr>`).join("")}
    </table>`:""}
  `;

  // Left column content
  const leftCol=`
    <div class="name-block">
      <div class="big-name">${e(p.name)}</div>
      <div class="name-sub">${[p.course,p.department,p.college].filter(Boolean).map(e).join(" · ")}</div>
    </div>
    ${edu.length?`<div class="sec">Education</div>
    ${edu.map(x=>`${entry(x.school,x.degree,"",x.year)}${x.grade?`<div class="entry-grade">CGPA / Grade: ${e(x.grade)}</div>`:""}`).join('<div style="margin-bottom:8pt"></div>')}`:""}
    ${exp.length?`<div class="sec">Experience</div>
    ${exp.map(x=>`${entry(x.company,x.role+(x.project?` — ${x.project}`:""),x.location||"",x.period)}${x.points?`<ul class="bul">${bullets(x.points)}</ul>`:""}`).join('<div style="margin-bottom:8pt"></div>')}`:""}
    ${prj.length?`<div class="sec">Notable Projects</div>
    ${prj.map(pr=>`${entry(pr.name,"Web Development",pr.link?"Github":"",pr.period)}${pr.points?`<ul class="bul">${bullets(pr.points)}</ul>`:""}`).join('<div style="margin-bottom:8pt"></div>')}`:""}
  `;

  return`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<title>${e(p.name)} — CV</title>
<style>
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{
  font-family:Georgia,"Times New Roman",serif;
  font-size:11pt;line-height:1.5;color:#1a1a1a;background:#fff;
  max-width:210mm;margin:0 auto;
  padding:1.5cm 1.4cm;
}
@media print{body{padding:0;max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:A4;margin:1.5cm 1.4cm}}
a{color:#000;text-decoration:none}

/* ── Section heading — small-caps + titlerule ── */
.sec{
  font-variant:small-caps;
  font-size:13pt;
  font-weight:normal;
  letter-spacing:.06em;
  border-bottom:.8pt solid ${accent};
  padding-bottom:2pt;
  margin:14pt 0 6pt;
  color:${accent};
}

/* ── Name block (left col header) ── */
.name-block{margin-bottom:4pt}
.big-name{font-size:22pt;font-weight:bold;letter-spacing:-.5pt;line-height:1.1}
.name-sub{font-size:10pt;color:#555;margin-top:3pt}

/* ── Two-column grid — 65 / 35 split ── */
.cols{
  display:grid;
  grid-template-columns:65fr 35fr;
  gap:0 4%;
  align-items:start;
}
.col-left{}
.col-right{
  border-left:0.5pt solid #ddd;
  padding-left:3%;
}

/* ── \entry style ── */
.entry{margin-bottom:2pt}
.entry-top{display:flex;justify-content:space-between;align-items:baseline;width:100%}
.entry-company{font-weight:bold;font-size:10.5pt}
.entry-role{font-style:italic;font-size:10pt}
.entry-loc,.entry-date{font-size:9.5pt;color:#555;white-space:nowrap;margin-left:6pt}
.entry-grade{font-size:9.5pt;color:#555;margin-top:1pt}

/* ── Bullet list ── */
ul.bul{list-style:disc;margin:3pt 0 4pt 14pt;padding:0}
ul.bul li{font-size:10pt;line-height:1.5;margin-bottom:1pt}

/* ── Right col contact box ── */
.contact-box{margin-bottom:10pt}
.contact-row{display:flex;align-items:flex-start;gap:6pt;font-size:9.5pt;line-height:1.6}
.contact-ico{font-size:8pt;margin-top:2pt;min-width:12pt;text-align:center;color:#555}

/* ── Right col table (skills, certs etc) — \tableentry style ── */
.tbl{border-collapse:collapse;width:100%;font-size:9.5pt;margin-bottom:6pt}
.tbl-lbl{font-variant:small-caps;color:#555;text-align:right;padding-right:6pt;vertical-align:top;white-space:nowrap;line-height:1.6}
.tbl-val{vertical-align:top;line-height:1.6}
</style></head><body>
<div class="cols">
  <div class="col-left">${leftCol}</div>
  <div class="col-right">${rightCol}</div>
</div>
</body></html>`;
}

function buildIndianHTML(p, accent="#000000"){
  const e=s=>(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const bullets=pts=>(pts||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>`<li>${e(l)}</li>`).join("");
  const edu =(p.education||[]).filter(x=>x.degree);
  const exp =(p.experience||[]).filter(x=>x.role||x.company);
  const prj =(p.projects||[]).filter(x=>x.name);
  const skl =(p.skillGroups||[]).filter(x=>x.category&&x.skills);
  const pos =(p.positions||[]).filter(x=>x.title);
  const cert=(p.certifications||[]).filter(x=>x.name);
  const liURL=p.linkedin?(p.linkedin.startsWith("http")?p.linkedin:`https://www.linkedin.com/in/${p.linkedin}/`):"";
  return`<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>${e(p.name)}</title><style>
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Times New Roman",serif;font-size:11pt;line-height:1.45;color:#000;background:#fff;padding:.8cm 1.2cm 1cm 1.4cm;max-width:210mm;margin:0 auto}
@media print{body{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:A4;margin:1cm 1.2cm 1cm 1.4cm}}
a{color:#000;text-decoration:none}
.hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4pt}
.hl{font-size:10.5pt;line-height:1.65}
.hr{text-align:right;font-size:10pt;line-height:1.65;flex-shrink:0;margin-left:10pt}
.hname{font-size:17pt;font-weight:bold;line-height:1.2;margin-bottom:1pt}
.sec{font-size:12pt;font-variant:small-caps;text-transform:uppercase;letter-spacing:.04em;border-bottom:.8pt solid ${accent};padding-bottom:1.5pt;margin:9pt 0 5pt;color:${accent}}
table.edu{width:calc(100% - 3mm);border-collapse:collapse;font-size:10pt;margin-top:3pt}
table.edu th,table.edu td{border:.5pt solid #000;padding:3pt 5pt;text-align:center}
table.edu th{font-weight:bold}
.rp{margin-bottom:6pt}
.rp-top,.rp-bot{display:flex;justify-content:space-between;align-items:baseline;width:100%}
.rpt{font-size:10.5pt;font-weight:bold}
.rps{font-size:9.5pt;font-style:italic}
.rpd{font-size:9pt;font-style:italic;white-space:nowrap;margin-left:8pt}
.rpl{font-size:9pt}
ul.prj{list-style:none;margin:0;padding:0}
ul.prj>li{margin-bottom:5pt;padding-left:2ex;position:relative}
ul.prj>li::before{content:"";position:absolute;left:0;top:5.5pt;width:3.5pt;height:3.5pt;background:#000;border-radius:50%}
ul.bul{list-style:none;margin:3pt 0 2pt 3ex;padding:0;text-align:justify}
ul.bul li{font-size:10pt;line-height:1.55;margin-bottom:1pt;padding-left:2ex;position:relative;text-align:justify}
ul.bul li::before{content:"";position:absolute;left:0;top:5.5pt;width:3.5pt;height:3.5pt;background:#000;border-radius:50%}
ul.skl{list-style:none;margin:2pt 0 0;padding:0}
ul.skl li{font-size:10pt;line-height:1.6;margin-bottom:1.5pt;padding-left:2ex;position:relative;display:block}
ul.skl li::before{content:"";position:absolute;left:0;top:5.5pt;width:3.5pt;height:3.5pt;background:#000;border-radius:50%}
.skc{font-weight:bold}
ul.por{list-style:none;margin:2pt 0 0;padding:0}
ul.por li{font-size:10pt;line-height:1.55;margin-bottom:2pt;padding-left:2ex;position:relative}
ul.por li::before{content:"";position:absolute;left:0;top:5.5pt;width:3.5pt;height:3.5pt;background:#000;border-radius:50%}
.prow{display:flex;justify-content:space-between;align-items:baseline;width:100%}
.ptl{font-weight:bold}.porg{font-style:italic}.pdt{font-style:italic;font-size:9.5pt;white-space:nowrap;margin-left:8pt}
hr.f{border:none;border-top:.5pt solid #000;margin-top:8pt}
</style></head><body>
<div class="hdr">
  <div class="hl">
    ${p.photo?`<img src="${p.photo}" style="width:52pt;height:52pt;border-radius:50%;object-fit:cover;float:right;margin:0 0 4pt 10pt;border:1.5pt solid #ddd;" alt="photo"/>`:""}
    <div class="hname">${e(p.name)}</div>
    ${p.course?`<div>${e(p.course)}</div>`:""}${p.department?`<div>${e(p.department)}</div>`:""}${p.college?`<div>${e(p.college)}</div>`:""}
  </div>
  <div class="hr">${p.phone?`<div>+91-${e(p.phone.replace(/^\+?91[-\s]?/,""))}</div>`:""}${p.email?`<div><a href="mailto:${e(p.email)}">${e(p.email)}</a></div>`:""}${liURL?`<div><a href="${e(liURL)}">${e(liURL.replace("https://",""))}</a></div>`:""}${p.github?`<div><a href="${e(p.github)}">${e(p.github.replace("https://",""))}</a></div>`:""}</div>
</div>
${p.summary?`<div style="font-size:9.5pt;color:#333;margin-bottom:4pt;font-style:italic;text-align:justify;border-left:2pt solid ${accent};padding-left:6pt">${e(p.summary)}</div>`:""} 
${edu.length?`<div class="sec">Education</div><table class="edu"><thead><tr><th>Degree/Certificate</th><th>Institute/Board</th><th>CGPA/Percentage</th><th>Year</th></tr></thead><tbody>${edu.map(r=>`<tr><td>${e(r.degree)}</td><td>${e(r.school)}</td><td>${e(r.grade)}</td><td>${e(r.year)}</td></tr>`).join("")}</tbody></table>`:""}
${exp.length?`<div class="sec">Experience</div>${exp.map(x=>`<div class="rp"><div class="rp-top"><span class="rpt">${e(x.role)}${x.company?`, ${e(x.company)}`:""}</span><span class="rpd">${e(x.period)}</span></div>${x.project?`<div class="rp-bot"><span class="rps">${e(x.project)}</span></div>`:""} ${x.points?`<ul class="bul">${bullets(x.points)}</ul>`:""}</div>`).join("")}`:""}
${prj.length?`<div class="sec">Notable Projects</div><ul class="prj">${prj.map(pr=>`<li><div class="rp-top"><span class="rpt">${e(pr.name)}</span><span class="rpd">${e(pr.period||"")}</span></div><div class="rp-bot"><span class="rps">Web Development</span>${pr.link?`<a href="${e(pr.link)}" class="rpl">Github</a>`:""}</div>${pr.points?`<ul class="bul">${bullets(pr.points)}</ul>`:""}</li>`).join("")}</ul>`:""}
${skl.length?`<div class="sec">Technical Skills</div><ul class="skl">${skl.map(g=>`<li><span class="skc">${e(g.category)}</span>:&ensp;${e(g.skills)}${g.level>0?`<div style="margin-top:2pt;height:3pt;width:100%;background:#eee;border-radius:2pt"><div style="height:3pt;width:${g.level}%;background:${accent};border-radius:2pt"></div></div>`:""}</li>`).join("")}</ul>`:""}
${pos.length?`<div class="sec">Positions of Responsibility</div><ul class="por">${pos.map(po=>`<li><div class="prow"><div><span class="ptl">${e(po.title)}</span>${po.org?`, <span class="porg">${e(po.org)}</span>`:""}</div><span class="pdt">${e(po.period||"")}</span></div></li>`).join("")}</ul>`:""}
${cert.length?`<div class="sec">Certificates</div><ul class="por">${cert.map(c=>`<li><div class="prow"><div><span class="ptl">${e(c.name)}</span>${c.issuer?` – <span class="porg">${e(c.issuer)}</span>`:""}</div><span class="pdt">${e(c.date||"")}</span></div></li>`).join("")}</ul>`:""}
<hr class="f"/></body></html>`;
}

function buildHarshibarHTML(p, accent="#141414"){
  const e=s=>(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const bullets=pts=>(pts||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>`<li>${e(l)}</li>`).join("");
  const edu=(p.education||[]).filter(x=>x.school||x.degree);
  const exp=(p.experience||[]).filter(x=>x.company||x.role);
  const prj=(p.projects||[]).filter(x=>x.name);
  const skl=(p.skillGroups||[]).filter(x=>x.category&&x.skills);
  const liURL=p.linkedin?(p.linkedin.startsWith("http")?p.linkedin:`https://www.linkedin.com/in/${p.linkedin}/`):"";
  const ghUser=p.github?p.github.replace("https://github.com/","").replace(/\/$/,""):"";
  return`<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>${e(p.name)}</title><style>
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:10.5pt;line-height:1.45;color:${accent};background:#fff;padding:.5in .5in .5in .5in;max-width:8.5in;margin:0 auto}
@media print{body{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:letter;margin:.55in}}
a{color:${accent};text-decoration:none}
.center{text-align:center}
.hname{font-size:24pt;font-weight:bold;letter-spacing:-.5pt;margin-bottom:4pt}
.hcontact{font-size:9.5pt;color:#333;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:4pt}
.hcontact .sep{color:#999}
.sec{font-size:11pt;font-weight:bold;text-transform:uppercase;letter-spacing:.06em;margin:11pt 0 2pt;border-bottom:2pt solid ${accent}40;padding-bottom:2pt;color:${accent}}
.sub{list-style:none;margin:0;padding:0}
.sub>li{margin-bottom:4pt}
.sh{display:flex;justify-content:space-between;align-items:baseline;width:100%}
.sh-main{font-weight:bold;font-size:10.5pt}
.sh-date{color:#4d4d4d;font-size:9.5pt;white-space:nowrap;margin-left:8pt}
.sh-sub{display:flex;justify-content:space-between;align-items:baseline;width:100%}
.sh-role{font-style:italic;font-size:10pt}
.sh-loc{color:#4d4d4d;font-size:9.5pt}
ul.bul{list-style:disc;margin:3pt 0 0 16pt;padding:0}
ul.bul li{font-size:10pt;line-height:1.5;margin-bottom:1pt}
.ph{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:1pt}
.ph-name{font-weight:bold;font-size:10.5pt}
.ph-date{color:#4d4d4d;font-size:9.5pt;white-space:nowrap;margin-left:8pt}
.skills-block{font-size:10pt;line-height:1.7}
.skc{font-weight:bold}
</style></head><body>
<div class="center">
  ${p.photo?`<img src="${p.photo}" style="width:60pt;height:60pt;border-radius:50%;object-fit:cover;margin-bottom:6pt;border:2pt solid #e5e7eb;" alt="photo"/><br/>`:""}
  <div class="hname">${e(p.name)}</div>
  <div class="hcontact">
    ${p.phone?`<span>📞 ${e(p.phone)}</span><span class="sep">|</span>`:""}
    ${p.email?`<span>✉ ${e(p.email)}</span><span class="sep">|</span>`:""}
    ${liURL?`<span><a href="${e(liURL)}">${e(liURL.replace("https://",""))}</a></span><span class="sep">|</span>`:""}
    ${ghUser?`<span><a href="${e(p.github)}">github.com/${e(ghUser)}</a></span><span class="sep">|</span>`:""}
    ${p.location?`<span>📍 ${e(p.location)}</span>`:""}
  </div>
</div>
${p.summary?`<p style="font-size:10pt;color:#444;margin:8pt 0 4pt;text-align:center;font-style:italic;border-bottom:1pt solid #e5e7eb;padding-bottom:6pt">${e(p.summary)}</p>`:""}
${exp.length?`<div class="sec">Experience</div><ul class="sub">${exp.map(x=>`<li><div class="sh"><span class="sh-main">${e(x.company)}</span><span class="sh-date">${e(x.period)}</span></div><div class="sh-sub"><span class="sh-role">${e(x.role)}${x.project?` (${e(x.project)})`:""}</span><span class="sh-loc">${e(x.location||"")}</span></div>${x.points?`<ul class="bul">${bullets(x.points)}</ul>`:""}</li>`).join("")}</ul>`:""}
${prj.length?`<div class="sec">Projects</div><ul class="sub">${prj.map(pr=>`<li><div class="ph"><span class="ph-name">${e(pr.name)}</span><span class="ph-date">${e(pr.period||"")}</span></div>${pr.points?`<ul class="bul">${bullets(pr.points)}</ul>`:""}</li>`).join("")}</ul>`:""}
${edu.length?`<div class="sec">Education</div><ul class="sub">${edu.map(x=>`<li><div class="sh"><span class="sh-main">${e(x.school)}</span><span class="sh-date">${e(x.year)}</span></div><div class="sh-sub"><span class="sh-role">${e(x.degree)}</span><span class="sh-loc">${e(x.grade||"")}</span></div></li>`).join("")}</ul>`:""}
${skl.length?`<div class="sec">Skills</div><div class="skills-block">${skl.map(g=>`<div style="margin-bottom:${g.level>0?"4":"1"}pt"><span class="skc">${e(g.category)}</span>: ${e(g.skills)}${g.level>0?`<div style="margin-top:2pt;height:4pt;background:#e5e7eb;border-radius:3pt"><div style="height:4pt;width:${g.level}%;background:${accent};border-radius:3pt"></div></div>`:""}</div>`).join("")}</div>`:""}
</body></html>`;
}

// ─── TCCV TWO-COLUMN GENERATOR ────────────────────────────────────────────────
function buildTCCVHTML(p, accent="#c45000"){
  const e=s=>(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const bullets=pts=>(pts||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>`<p class="ev-desc">${e(l)}</p>`).join("");
  const exp =(p.experience||[]).filter(x=>x.company||x.role);
  const edu =(p.education||[]).filter(x=>x.degree||x.school);
  const prj =(p.projects||[]).filter(x=>x.name);
  const skl =(p.skillGroups||[]).filter(x=>x.category&&x.skills);
  const pos =(p.positions||[]).filter(x=>x.title);
  const cert=(p.certifications||[]).filter(x=>x.name);
  const liURL=p.linkedin?(p.linkedin.startsWith("http")?p.linkedin:`https://www.linkedin.com/in/${p.linkedin}/`):"";

  // Left col: Experience + Projects + Education
  // Right col: Personal info + Positions + Skills + Certs

  const leftHTML=`
${exp.length?`
<div class="sec">Work Experience</div>
${exp.map(x=>`
<div class="ev">
  <div class="ev-date">${e(x.period)}</div>
  <div class="ev-body">
    <div class="ev-company">${e(x.company)}</div>
    <div class="ev-role">${e(x.role)}${x.project?` – <em>${e(x.project)}</em>`:""}</div>
    ${bullets(x.points)}
  </div>
</div>`).join("")}`:""}

${prj.length?`
<div class="sec">Notable Projects</div>
${prj.map(pr=>`
<div class="ev">
  <div class="ev-date">${e(pr.period||"")}</div>
  <div class="ev-body">
    <div class="ev-company">${e(pr.name)}</div>
    ${pr.link?`<div class="ev-role"><a href="${e(pr.link)}">${e(pr.link.replace("https://",""))}</a></div>`:""}
    ${bullets(pr.points)}
  </div>
</div>`).join("")}`:""}

${edu.length?`
<div class="sec">Education</div>
${edu.map(x=>`
<div class="yr">
  <div class="yr-date">${e(x.year)}</div>
  <div class="yr-body">
    <div class="yr-degree">${e(x.degree)}</div>
    <div class="yr-school">${e(x.school)}${x.grade?` — ${e(x.grade)}`:""}</div>
  </div>
</div>`).join("")}`:""}
`;

  const rightHTML=`
<!-- Personal info box -->
<div class="info-box">
  ${p.location?`<div class="info-row"><span class="info-ico">📍</span><span>${e(p.location)}</span></div>`:""}
  ${p.phone?`<div class="info-row"><span class="info-ico">📞</span><span>${e(p.phone)}</span></div>`:""}
  ${p.email?`<div class="info-row"><span class="info-ico">✉</span><span><a href="mailto:${e(p.email)}">${e(p.email)}</a></span></div>`:""}
  ${liURL?`<div class="info-row"><span class="info-ico">in</span><span><a href="${e(liURL)}">${e(liURL.replace("https://www.",""))}</a></span></div>`:""}
  ${p.github?`<div class="info-row"><span class="info-ico">⌥</span><span><a href="${e(p.github)}">${e(p.github.replace("https://",""))}</a></span></div>`:""}
</div>

${skl.length?`
<div class="sec">Technical Skills</div>
${skl.map(g=>`
<div class="fact">
  <div class="fact-lbl">${e(g.category)}</div>
  <div class="fact-val">${e(g.skills)}</div>
</div>`).join("")}`:""}

${pos.length?`
<div class="sec">Positions</div>
${pos.map(po=>`
<div class="yr">
  <div class="yr-date">${e(po.period||"")}</div>
  <div class="yr-body">
    <div class="yr-degree">${e(po.title)}</div>
    ${po.org?`<div class="yr-school">${e(po.org)}</div>`:""}
  </div>
</div>`).join("")}`:""}

${cert.length?`
<div class="sec">Certifications</div>
${cert.map(c=>`
<div class="yr">
  <div class="yr-date">${e(c.date||"")}</div>
  <div class="yr-body">
    <div class="yr-degree">${e(c.name)}</div>
    ${c.issuer?`<div class="yr-school">${e(c.issuer)}</div>`:""}
  </div>
</div>`).join("")}`:""}
`;

  return`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>
<title>${e(p.name)} — CV</title>
<style>
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{
  font-family:"Linux Libertine","Georgia","Times New Roman",serif;
  font-size:10.5pt;line-height:1.5;color:#222;background:#fff;
  max-width:210mm;margin:0 auto;
}
@media print{body{max-width:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:A4;margin:1cm}}
a{color:${accent};text-decoration:none}
a:hover{text-decoration:underline}

/* ── Top name banner ── */
.banner{
  background:#404040;
  color:#fff;
  padding:14pt 18pt 12pt;
  text-align:left;
}
.banner-name{
  font-size:22pt;
  font-weight:bold;
  letter-spacing:-.3pt;
  line-height:1.1;
  margin-bottom:3pt;
}
.banner-sub{
  font-size:10pt;
  color:#ccc;
  line-height:1.4;
}

/* ── Two-column body ── */
.body{
  display:grid;
  grid-template-columns:1fr 200pt;
  min-height:240mm;
}
.left{
  padding:14pt 16pt 14pt 18pt;
  border-right:1pt solid #e0e0e0;
}
.right{
  padding:14pt 14pt 14pt 14pt;
  background:#fafafa;
}

/* ── Section heading — accent rule ── */
.sec{
  font-size:11pt;
  font-weight:bold;
  text-transform:uppercase;
  letter-spacing:.08em;
  color:${accent};
  border-bottom:1.5pt solid ${accent};
  padding-bottom:2pt;
  margin:14pt 0 6pt;
}
.sec:first-child{margin-top:0}

/* ── Event list (Work experience / Projects) ── */
.ev{
  display:grid;
  grid-template-columns:70pt 1fr;
  gap:4pt;
  margin-bottom:8pt;
}
.ev-date{
  font-size:9pt;
  color:#888;
  line-height:1.4;
  padding-top:1pt;
  text-align:right;
  padding-right:8pt;
  border-right:2pt solid #e0e0e0;
}
.ev-body{padding-left:4pt}
.ev-company{font-weight:bold;font-size:10.5pt}
.ev-role{font-style:italic;font-size:9.5pt;color:#555;margin-bottom:2pt}
.ev-desc{font-size:9.5pt;color:#333;line-height:1.5;margin-bottom:1pt}

/* ── Year list (Education / Positions) ── */
.yr{
  display:grid;
  grid-template-columns:50pt 1fr;
  gap:4pt;
  margin-bottom:5pt;
}
.yr-date{
  font-size:9pt;
  color:#888;
  text-align:right;
  padding-right:8pt;
  border-right:2pt solid #e0e0e0;
  line-height:1.4;
  padding-top:1pt;
}
.yr-body{padding-left:4pt}
.yr-degree{font-weight:bold;font-size:10pt}
.yr-school{font-size:9.5pt;color:#555;font-style:italic}

/* ── Personal info box ── */
.info-box{
  background:#fff;
  border:1pt solid #ddd;
  border-radius:4pt;
  padding:8pt 10pt;
  margin-bottom:4pt;
  font-size:9.5pt;
}
.info-row{
  display:flex;
  align-items:flex-start;
  gap:6pt;
  margin-bottom:4pt;
  line-height:1.45;
  word-break:break-all;
}
.info-ico{
  font-size:10pt;
  flex-shrink:0;
  width:14pt;
  text-align:center;
  color:#c45000;
}

/* ── Fact list (Skills) ── */
.fact{
  margin-bottom:4pt;
  font-size:9.5pt;
}
.fact-lbl{
  font-weight:bold;
  color:#c45000;
  font-size:9pt;
  text-transform:uppercase;
  letter-spacing:.05em;
  margin-bottom:1pt;
}
.fact-val{color:#333;line-height:1.4}
</style></head><body>

<!-- ══ NAME BANNER ══ -->
<div class="banner">
  <div class="banner-name">${e(p.name)}</div>
  <div class="banner-sub">
    ${[p.course,p.department,p.college].filter(Boolean).join(" · ")}
  </div>
</div>

<!-- ══ TWO COLUMNS ══ -->
<div class="body">
  <div class="left">${leftHTML}</div>
  <div class="right">${rightHTML}</div>
</div>

</body></html>`;
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App(){
  const [profile,setProfile]=useState(EMPTY);
  const [mode,setMode]      =useState("resume");
  const [pStep,setPStep]    =useState(0);
  const [rStep,setRStep]    =useState(0);
  const [pTpl,setPTpl]      =useState("zoro");
  const [rTpl,setRTpl]      =useState("indian");
  const [pvKey,setPvKey]    =useState(0);
  const [showPM,setShowPM]  =useState(false);
  const [showRM,setShowRM]  =useState(false);
  const [saved,setSaved]    =useState(false);
  const [accent,setAccent]  =useState("#000000");
  const [showScore,setShowScore]=useState(false);
  const [score,setScore]    =useState(null);
  const [scoreLoad,setScoreLoad]=useState(false);
  const [shareURL,setShareURL]  =useState(null);
  const [shareCopied,setShareCopied]=useState(false);
  const [dragSec,setDragSec]=useState(null);
  const [sectionOrder,setSectionOrder]=useState(["experience","projects","skillGroups","positions","certifications"]);

  // ── Versions ──
  const [versions,setVersions]   =useState([]);   // [{id,name,ts,profile,rTpl,accent}]
  const [showVer,setShowVer]     =useState(false);
  const [verName,setVerName]     =useState("");

  // ── Interview prep ──
  const [showInterview,setShowInterview]=useState(false);
  const [interviewQs,setInterviewQs]   =useState(null);
  const [interviewLoad,setInterviewLoad]=useState(false);

  // ── Job search ──
  const [showJobs,setShowJobs]   =useState(false);
  const [jobs,setJobs]           =useState(null);
  const [jobsLoad,setJobsLoad]   =useState(false);

  // ── Multi-language ──
  const [showLang,setShowLang]   =useState(false);
  const [langResult,setLangResult]=useState(null);
  const [langLoad,setLangLoad]   =useState(false);
  const [langTarget,setLangTarget]=useState("");

  // ── Undo / Redo ──
  const [history,setHistory]     =useState([JSON.parse(JSON.stringify(EMPTY))]);
  const [histIdx,setHistIdx]     =useState(0);
  const histRef                  =useRef({history:[JSON.parse(JSON.stringify(EMPTY))],idx:0});

  // ── Inline edit ──
  const [editMode,setEditMode]   =useState(false);
  const iframeRef                =useRef(null);

  // ── AI Chat ──
  const [showChat,setShowChat]   =useState(false);
  const [chatMsgs,setChatMsgs]   =useState([]);
  const [chatInput,setChatInput] =useState("");
  const [chatLoad,setChatLoad]   =useState(false);

  // ── Tailor full resume ──
  const [showTailor,setShowTailor]=useState(false);
  const [tailorJD,setTailorJD]   =useState("");
  const [tailorLoad,setTailorLoad]=useState(false);

  // ── History-aware profile setter ──
  function pushProfile(next){
    const snap=JSON.parse(JSON.stringify(next));
    const h=histRef.current.history.slice(0,histRef.current.idx+1);
    h.push(snap);if(h.length>50)h.shift();
    histRef.current={history:h,idx:h.length-1};
    setHistory([...h]);setHistIdx(h.length-1);
    setProfile(next);
  }
  const upF =(k,v)    =>pushProfile({...profile,[k]:v});
  const upA =(arr,i,f,v)=>pushProfile({...profile,[arr]:profile[arr].map((x,j)=>j===i?{...x,[f]:v}:x)});
  const addA=(arr,t)  =>pushProfile({...profile,[arr]:[...(profile[arr]||[]),{...t}]});
  const rmA =(arr,i)  =>pushProfile({...profile,[arr]:profile[arr].filter((_,j)=>j!==i)});
  const moveA=(arr,i,dir)=>{
    const a=[...(profile[arr]||[])];const j=i+dir;if(j<0||j>=a.length)return;
    [a[i],a[j]]=[a[j],a[i]];pushProfile({...profile,[arr]:a});
  };

  function undo(){
    const h=histRef.current;if(h.idx<=0)return;
    const ni=h.idx-1;histRef.current.idx=ni;setHistIdx(ni);
    setProfile(JSON.parse(JSON.stringify(h.history[ni])));
  }
  function redo(){
    const h=histRef.current;if(h.idx>=h.history.length-1)return;
    const ni=h.idx+1;histRef.current.idx=ni;setHistIdx(ni);
    setProfile(JSON.parse(JSON.stringify(h.history[ni])));
  }
  function clearAll(){
    if(!window.confirm("Clear everything and start fresh?"))return;
    pushProfile(JSON.parse(JSON.stringify(EMPTY)));
    setRTpl("indian");setAccent("#000000");setRStep(0);
  }

  // ── Keyboard shortcuts ──
  useEffect(()=>{
    function onKey(e){
      const mod=e.ctrlKey||e.metaKey;
      if(mod&&e.key==="z"&&!e.shiftKey){e.preventDefault();undo();}
      if(mod&&(e.key==="y"||(e.key==="z"&&e.shiftKey))){e.preventDefault();redo();}
      if(mod&&e.key==="s"){e.preventDefault();saveVersion();}
      if(mod&&e.key==="p"){e.preventDefault();printR();}
    }
    window.addEventListener("keydown",onKey);
    return()=>window.removeEventListener("keydown",onKey);
  });

  // ── 📧 Email resume ──
  function emailResume(){
    const sub=encodeURIComponent(`Resume — ${profile.name||"Candidate"}`);
    const body=encodeURIComponent(`Hi,\n\nPlease find my resume attached.\n\nBest regards,\n${profile.name||""}`);
    window.location.href=`mailto:?subject=${sub}&body=${body}`;
  }

  // ── 💾 AUTO-SAVE to browser storage ──
  useEffect(()=>{
    const t=setTimeout(async()=>{
      try{
        await window.storage.set("portcraft_autosave",JSON.stringify({profile,rTpl,accent,pTpl}));
        setSaved(true);setTimeout(()=>setSaved(false),1800);
      }catch{}
    },800);
    return()=>clearTimeout(t);
  },[profile,pTpl,rTpl,accent]);

  // Load autosave on mount
  useEffect(()=>{
    (async()=>{
      try{
        const r=await window.storage.get("portcraft_autosave");
        if(r?.value){const d=JSON.parse(r.value);if(d.profile)setProfile(d.profile);if(d.rTpl)setRTpl(d.rTpl);if(d.accent)setAccent(d.accent);if(d.pTpl)setPTpl(d.pTpl);}
      }catch{}
      // Load versions
      try{
        const r=await window.storage.get("portcraft_versions");
        if(r?.value)setVersions(JSON.parse(r.value));
      }catch{}
      // Load from share URL param
      try{
        const p=new URLSearchParams(window.location.search).get("r");
        if(p){const d=JSON.parse(decodeURIComponent(escape(atob(p))));if(d.profile)setProfile(d.profile);if(d.rTpl)setRTpl(d.rTpl);if(d.accent)setAccent(d.accent);}
      }catch{}
    })();
  },[]);

  // Reset accent when template changes
  useEffect(()=>{
    const defaults={indian:"#000000",harshibar:"#141414",tccv:"#c45000",paracol:"#1a1a1a"};
    setAccent(defaults[rTpl]||"#000000");
  },[rTpl]);

  const resumeHTML = rTpl==="harshibar" ? buildHarshibarHTML(profile,accent)
                   : rTpl==="tccv"      ? buildTCCVHTML(profile,accent)
                   : rTpl==="paracol"   ? buildParacolHTML(profile,accent)
                   : buildIndianHTML(profile,accent);

  function dlPort(){alert("Portfolio export works when running locally with npm run dev.");}

  function printR(){
    const w=window.open("","_blank");if(!w)return;
    w.document.write(resumeHTML);w.document.close();setTimeout(()=>w.print(),600);
  }

  // ── 🌐 Export standalone HTML ──
  function exportHTML(){
    const blob=new Blob([resumeHTML],{type:"text/html"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download=`${(profile.name||"resume").replace(/\s+/g,"-")}-resume.html`;
    a.click();URL.revokeObjectURL(a.href);
  }

  // ── 📝 Save version ──
  async function saveVersion(){
    const name=verName.trim()||`Version ${versions.length+1}`;
    const ver={id:Date.now(),name,ts:new Date().toLocaleString(),profile:JSON.parse(JSON.stringify(profile)),rTpl,accent};
    const next=[ver,...versions].slice(0,8);
    setVersions(next);setVerName("");
    try{await window.storage.set("portcraft_versions",JSON.stringify(next));}catch{}
  }
  async function deleteVersion(id){
    const next=versions.filter(v=>v.id!==id);setVersions(next);
    try{await window.storage.set("portcraft_versions",JSON.stringify(next));}catch{}
  }
  function loadVersion(ver){setProfile(ver.profile);setRTpl(ver.rTpl);setAccent(ver.accent);setShowVer(false);}

  // ── 📋 Sample fill ──
  function fillSample(){setProfile(JSON.parse(JSON.stringify(SAMPLE)));}

  // ── 📊 Resume score ──
  async function runScore(){
    if(!profile.name)return;
    setScoreLoad(true);setScore(null);setShowScore(true);
    const p=parseJ(await callClaude(
      `Score this resume 0-100. Return ONLY valid JSON:\n{"overall":78,"sections":{"experience":80,"projects":75,"skills":85,"completeness":70},"tips":["tip1","tip2","tip3"],"strength":"one sentence"}\nNAME:${profile.name}\nEXP:${(profile.experience||[]).map(x=>`${x.role} at ${x.company}: ${(x.points||"").substring(0,120)}`).join("; ")}\nPROJECTS:${(profile.projects||[]).map(x=>x.name).join(", ")}\nSKILLS:${(profile.skillGroups||[]).map(g=>g.skills).join(", ")}`
    ));
    setScore(p);setScoreLoad(false);
  }

  // ── 🔗 Share link ──
  function genShare(){
    try{
      const data=btoa(unescape(encodeURIComponent(JSON.stringify({profile,rTpl,accent}))));
      const url=`${window.location.href.split("?")[0]}?r=${data}`;
      navigator.clipboard.writeText(url).then(()=>{setShareCopied(true);setTimeout(()=>setShareCopied(false),2500);});
    }catch{}
  }

  // ── 🧠 Interview prep ──
  async function genInterview(){
    if(!profile.name)return;
    setInterviewLoad(true);setInterviewQs(null);setShowInterview(true);
    const expStr=(profile.experience||[]).map(x=>`${x.role} at ${x.company}`).join("; ");
    const sklStr=(profile.skillGroups||[]).filter(g=>g.skills).map(g=>g.skills).join(", ");
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:4000,
          messages:[{role:"user",content:`Generate interview Q&A for this candidate. Return ONLY valid JSON with NO extra text:\n{"technical":[{"q":"question","a":"answer"},{"q":"question","a":"answer"},{"q":"question","a":"answer"}],"behavioral":[{"q":"question","a":"answer"},{"q":"question","a":"answer"},{"q":"question","a":"answer"}],"roleSpecific":[{"q":"question","a":"answer"},{"q":"question","a":"answer"},{"q":"question","a":"answer"}]}\nNAME:${profile.name}\nROLES:${expStr}\nSKILLS:${sklStr}\nKeep each answer to 2-3 sentences max.`}]
        })
      });
      const d=await r.json();
      const text=(d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
      const parsed=parseJ(text);
      setInterviewQs(parsed||{technical:[],behavioral:[],roleSpecific:[]});
    }catch{
      setInterviewQs({technical:[],behavioral:[],roleSpecific:[]});
    }
    setInterviewLoad(false);
  }

  // ── 🔍 Job search — real listings via web search ──
  async function findJobs(){
    if(!profile.name)return;
    setJobsLoad(true);setJobs(null);setShowJobs(true);
    const sklStr=(profile.skillGroups||[]).map(g=>g.skills).filter(Boolean).join(", ");
    const expStr=(profile.experience||[]).map(x=>`${x.role} at ${x.company}`).join(", ");
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:2000,
          tools:[{"type":"web_search_20250305","name":"web_search"}],
          messages:[{role:"user",content:`Search for real current job openings in India for a software engineer with these skills: ${sklStr}. Experience: ${expStr}. Search LinkedIn Jobs, Naukri, and company career pages. Find 5 real job postings with actual application URLs. Return ONLY valid JSON: {"jobs":[{"title":"","company":"","match":85,"reason":"why this fits","level":"SDE-1","location":"","applyUrl":"REAL URL from search results"}]}`}]
        })
      });
      const d=await r.json();
      // Extract text from response (may include tool_use blocks)
      const text=(d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
      const parsed=parseJ(text);
      setJobs(parsed||{jobs:[]});
    }catch(err){
      setJobs({jobs:[]});
    }
    setJobsLoad(false);
  }

  // ── 🌍 Multi-language translate ──
  async function translateResume(lang){
    if(!profile.name)return;
    setLangLoad(true);setLangResult(null);setLangTarget(lang);
    const expStr=(profile.experience||[]).map(x=>`${x.role} at ${x.company}:\n${(x.points||"").substring(0,300)}`).join("\n\n");
    const prjStr=(profile.projects||[]).map(x=>`${x.name}:\n${(x.points||"").substring(0,300)}`).join("\n\n");
    const sklStr=(profile.skillGroups||[]).filter(g=>g.skills).map(g=>`${g.category}: ${g.skills}`).join("\n");
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:4000,
          messages:[{role:"user",content:`Translate ALL text in this resume to ${lang}. Return ONLY valid JSON, no extra text:\n{"summary":"","experience":[{"role":"","company":"","project":"","points":"translated bullet1\\ntranslated bullet2"}],"projects":[{"name":"","points":"translated bullet1\\ntranslated bullet2"}],"skillGroups":[{"category":"","skills":""}]}\n\nSUMMARY:${profile.summary||"N/A"}\n\nEXPERIENCE:\n${expStr}\n\nPROJECTS:\n${prjStr}\n\nSKILLS:\n${sklStr}`}]
        })
      });
      const d=await r.json();
      const text=(d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
      const parsed=parseJ(text);
      if(parsed){
        const translated=JSON.parse(JSON.stringify(profile));
        if(parsed.summary)translated.summary=parsed.summary;
        if(parsed.experience?.length)parsed.experience.forEach((x,i)=>{if(translated.experience[i]){if(x.role)translated.experience[i].role=x.role;if(x.company)translated.experience[i].company=x.company;if(x.points)translated.experience[i].points=x.points;}});
        if(parsed.projects?.length)parsed.projects.forEach((x,i)=>{if(translated.projects[i]){if(x.name)translated.projects[i].name=x.name;if(x.points)translated.projects[i].points=x.points;}});
        if(parsed.skillGroups?.length)parsed.skillGroups.forEach((x,i)=>{if(translated.skillGroups[i]){if(x.category)translated.skillGroups[i].category=x.category;if(x.skills)translated.skillGroups[i].skills=x.skills;}});
        setLangResult({lang,profile:translated});
      }else{
        setLangResult({lang,error:true});
      }
    }catch{
      setLangResult({lang,error:true});
    }
    setLangLoad(false);
  }

  // ── 💬 Floating AI Chat ──
  async function sendChat(msg){
    if(!msg.trim()||chatLoad)return;
    const userMsg={role:"user",text:msg};
    const msgs=[...chatMsgs,userMsg];
    setChatMsgs(msgs);setChatInput("");setChatLoad(true);
    const ctx=`You are PortCraft AI, a resume expert. The user's resume:\nName:${profile.name}\nExp:${(profile.experience||[]).map(x=>`${x.role}@${x.company}`).join(", ")}\nSkills:${(profile.skillGroups||[]).map(g=>g.skills).filter(Boolean).join(", ")}\nProjects:${(profile.projects||[]).map(x=>x.name).join(", ")}\n\nAnswer concisely and helpfully.`;
    const history=msgs.slice(-8).map(m=>({role:m.role==="user"?"user":"assistant",content:m.text}));
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:600,system:ctx,messages:history})});
    const d=await r.json();
    const reply=(d.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("");
    setChatMsgs(prev=>[...prev,{role:"assistant",text:reply||"Sorry, couldn't respond."}]);
    setChatLoad(false);
  }

  // ── 🎯 Tailor entire resume to JD ──
  async function tailorFull(){
    if(!tailorJD.trim()||!profile.name)return;
    setTailorLoad(true);
    const expStr=(profile.experience||[]).map(x=>`${x.role}@${x.company}:\n${x.points||""}`).join("\n\n");
    const prjStr=(profile.projects||[]).map(x=>`${x.name}:\n${x.points||""}`).join("\n\n");
    const sklStr=(profile.skillGroups||[]).map(g=>`${g.category}:${g.skills}`).join("\n");
    const raw=await callClaude(
      `Tailor this entire resume to the job description below. Rewrite bullets to match JD keywords, reorder skills by relevance, improve summary. Return ONLY valid JSON:\n{"summary":"","experience":[{"role":"","company":"","project":"","points":"bullet1\\nbullet2"}],"projects":[{"name":"","points":""}],"skillGroups":[{"category":"","skills":""}]}\nNAME:${profile.name}\nSUMMARY:${profile.summary||""}\nEXPERIENCE:\n${expStr}\nPROJECTS:\n${prjStr}\nSKILLS:\n${sklStr}\n\nJOB DESCRIPTION:\n${tailorJD.substring(0,2500)}`
    );
    const parsed=parseJ(raw);
    if(parsed){
      const tailored=JSON.parse(JSON.stringify(profile));
      if(parsed.summary)tailored.summary=parsed.summary;
      if(parsed.experience?.length)parsed.experience.forEach((x,i)=>{if(tailored.experience[i]){if(x.role)tailored.experience[i].role=x.role;if(x.points)tailored.experience[i].points=x.points;}});
      if(parsed.projects?.length)parsed.projects.forEach((x,i)=>{if(tailored.projects[i]){if(x.name)tailored.projects[i].name=x.name;if(x.points)tailored.projects[i].points=x.points;}});
      if(parsed.skillGroups?.length)parsed.skillGroups.forEach((x,i)=>{if(tailored.skillGroups[i]){if(x.skills)tailored.skillGroups[i].skills=x.skills;}});
      pushProfile(tailored);
    }
    setTailorLoad(false);setShowTailor(false);
  }

  const themes = TEMPLATE_THEMES[rTpl]||[];
  const rSteps=["Template","Profile","Preview"];
  const pSteps=["Profile","Template","Preview"];
  const tSteps=["AI Tools"];
  const step    =mode==="portfolio"?pStep:mode==="resume"?rStep:0;
  const setStep =mode==="portfolio"?setPStep:mode==="resume"?setRStep:()=>{};
  const steps   =mode==="tools"?tSteps:mode==="resume"?rSteps:pSteps;

  function renderContent(){
    if(mode==="tools")return <ToolsPane profile={profile}/>;

    if(mode==="resume"){
      if(step===0)return <ResumeTplPicker sel={rTpl} onSel={id=>{setRTpl(id);setPvKey(k=>k+1);}}/>;
      if(step===1)return <ProfileForm profile={profile} upF={upF} upA={upA} addA={addA} rmA={rmA} moveA={moveA} setProfile={setProfile} rTpl={rTpl} sectionOrder={sectionOrder} setSectionOrder={setSectionOrder}/>;
      return(
        <div>
          <div style={{display:"flex",gap:10,marginBottom:10,flexWrap:"wrap"}}>
            <button style={BP} onClick={()=>setShowRM(true)}><Ieye s={15}/> Full Preview</button>
            <button style={BG} onClick={printR}><Idl s={15}/> Print PDF</button>
            <button style={{...BG,padding:"10px 14px",fontSize:12}} onClick={()=>setRStep(0)}>← Change Template</button>
          </div>
          <p style={{fontSize:11,color:"rgba(255,255,255,.3)",marginBottom:8}}>Template: <strong style={{color:ACCENT}}>{RESUME_TEMPLATES.find(t=>t.id===rTpl)?.name}</strong></p>
          <div style={{border:"1px solid rgba(255,255,255,.08)",borderRadius:13,overflow:"hidden",background:"#fff"}}>
            <iframe key={pvKey} srcDoc={resumeHTML} style={{width:"100%",height:500,border:"none"}} sandbox={SANDBOX}/>
          </div>
        </div>
      );
    }

    // portfolio
    if(step===0)return <ProfileForm profile={profile} upF={upF} upA={upA} addA={addA} rmA={rmA} moveA={moveA} setProfile={setProfile} rTpl="indian" sectionOrder={sectionOrder} setSectionOrder={setSectionOrder}/>;
    if(step===1)return <PortTplPicker sel={pTpl} onSel={id=>{setPTpl(id);setPvKey(k=>k+1);}}/>;
    return(
      <div>
        <div style={{display:"flex",gap:10,marginBottom:10}}>
          <button style={BP} onClick={()=>setShowPM(true)}><Ieye s={15}/> Full Preview</button>
          <button style={BG} onClick={dlPort}><Icode s={15}/> Download HTML</button>
        </div>
        <div style={{border:"1px solid rgba(255,255,255,.08)",borderRadius:13,overflow:"hidden",background:"#000",height:360,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <p style={{color:"rgba(255,255,255,.3)",fontSize:13,textAlign:"center"}}>🚀 Portfolio templates with Three.js / Sketchfab<br/>run when deployed locally with <code style={{background:"rgba(255,255,255,.1)",padding:"2px 6px",borderRadius:4}}>npm run dev</code></p>
        </div>
      </div>
    );
  }

  const isFillStep = mode==="resume" && step===1;

  return(
    <div style={{background:"#050507",color:"#fff",height:"100vh",display:"flex",flexDirection:"column",fontFamily:"Inter,-apple-system,sans-serif",overflow:"hidden"}}>
      <style>{`*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(99,102,241,.3);border-radius:2px}input:focus,textarea:focus{border-color:#6366f1!important;box-shadow:0 0 0 2px rgba(99,102,241,.12)}button:hover{opacity:.9}`}</style>

      {/* Header */}
      <header style={{padding:"9px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid rgba(255,255,255,.05)",flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:7}}>
          <div style={{width:26,height:26,borderRadius:7,background:GRADIENT,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13,color:"#fff"}}>P</div>
          <span style={{fontWeight:800,fontSize:15}}>PortCraft</span>
          {saved&&<span style={{fontSize:10,color:"#22c55e",marginLeft:5}}>☁ Saved</span>}
        </div>
        <div style={{display:"flex",background:"rgba(255,255,255,.04)",borderRadius:9,padding:3,border:"1px solid rgba(255,255,255,.06)"}}>
          {["portfolio","resume","tools"].map(m=>(
            <button key={m} onClick={()=>setMode(m)} style={{padding:"5px 13px",borderRadius:7,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:600,background:mode===m?ACCENT:"transparent",color:mode===m?"#fff":"rgba(255,255,255,.5)",textTransform:"capitalize"}}>{m}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:5}}>
          {mode==="resume"&&<button onClick={()=>setShowRM(true)} style={{...BG,padding:"5px 10px",fontSize:11}}><Ieye/></button>}
          {mode==="resume"&&<button onClick={printR} style={{...BP,padding:"5px 10px",fontSize:11}}><Idl s={13}/> PDF</button>}
          {mode==="portfolio"&&<button onClick={dlPort} style={{...BP,padding:"5px 10px",fontSize:11}}><Icode s={13}/> Export</button>}
        </div>
      </header>

      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        {/* Sidebar steps */}
        <nav style={{width:185,borderRight:"1px solid rgba(255,255,255,.05)",padding:"12px 0",flexShrink:0,overflowY:"auto",display:"flex",flexDirection:"column"}}>
          <div style={{padding:"0 13px 8px",fontSize:9,fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:"rgba(255,255,255,.2)"}}>{mode==="tools"?"ai tools":mode}</div>
          {steps.map((lbl,i)=>(
            <button key={i} onClick={()=>setStep(i)} style={{display:"flex",alignItems:"center",gap:7,padding:"8px 13px",background:step===i?`${ACCENT}10`:"transparent",border:"none",borderLeft:`3px solid ${step===i?ACCENT:"transparent"}`,cursor:"pointer",textAlign:"left",fontFamily:"inherit",color:step===i?ACCENT:"rgba(255,255,255,.4)",width:"100%"}}>
              <span style={{width:19,height:19,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,background:i<step?ACCENT:step===i?`${ACCENT}20`:"rgba(255,255,255,.05)",color:i<step?"#fff":step===i?ACCENT:"rgba(255,255,255,.3)"}}>{i<step?"✓":i+1}</span>
              <span style={{fontSize:12,fontWeight:600}}>{lbl}</span>
            </button>
          ))}

          {/* ── Active template badge ── */}
          {mode==="resume"&&step>0&&(
            <div style={{margin:"10px 10px 0",padding:"7px 10px",borderRadius:8,background:RESUME_TEMPLATES.find(t=>t.id===rTpl)?.color+"15",border:`1px solid ${RESUME_TEMPLATES.find(t=>t.id===rTpl)?.color}30`}}>
              <p style={{fontSize:9,color:"rgba(255,255,255,.4)",marginBottom:1}}>TEMPLATE</p>
              <p style={{fontSize:11,fontWeight:700,color:RESUME_TEMPLATES.find(t=>t.id===rTpl)?.color}}>{RESUME_TEMPLATES.find(t=>t.id===rTpl)?.name}</p>
            </div>
          )}

          {/* ── 🎨 Theme colour picker ── */}
          {mode==="resume"&&step>0&&themes.length>0&&(
            <div style={{margin:"10px 10px 0",padding:"8px 10px",borderRadius:8,background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.06)"}}>
              <p style={{fontSize:9,fontWeight:700,letterSpacing:1,color:"rgba(255,255,255,.35)",marginBottom:6}}>🎨 ACCENT COLOUR</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                {themes.map(th=>(
                  <button key={th.c} onClick={()=>{setAccent(th.c);setPvKey(k=>k+1);}} title={th.label}
                    style={{width:20,height:20,borderRadius:"50%",background:th.c,border:`2px solid ${accent===th.c?"#fff":"transparent"}`,cursor:"pointer",padding:0,outline:"none"}}>
                  </button>
                ))}
                {/* Custom colour input */}
                <input type="color" value={accent} onChange={e=>{setAccent(e.target.value);setPvKey(k=>k+1);}}
                  title="Custom colour"
                  style={{width:20,height:20,borderRadius:"50%",border:"2px solid rgba(255,255,255,.2)",cursor:"pointer",padding:0,background:"none"}}/>
              </div>
            </div>
          )}

          {/* ── Utility buttons ── */}
          {mode==="resume"&&(
            <div style={{margin:"10px 10px 0",display:"flex",flexDirection:"column",gap:5}}>
              {/* Undo/Redo row */}
              <div style={{display:"flex",gap:5}}>
                <button onClick={undo} disabled={histIdx<=0} style={{...BG,padding:"6px 0",fontSize:11,justifyContent:"center",flex:1,opacity:histIdx<=0?0.3:1}} title="Ctrl+Z">↩ Undo</button>
                <button onClick={redo} disabled={histIdx>=history.length-1} style={{...BG,padding:"6px 0",fontSize:11,justifyContent:"center",flex:1,opacity:histIdx>=history.length-1?0.3:1}} title="Ctrl+Y">↪ Redo</button>
              </div>
              <button onClick={clearAll} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",color:"#ef4444"}}>🗑️ Clear All</button>
              <button onClick={fillSample} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%"}}>📋 Sample Fill</button>
              <button onClick={exportHTML} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%"}}>🌐 Export HTML</button>
              <button onClick={emailResume} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%"}}>📧 Email Resume</button>
              <button onClick={()=>setShowVer(true)} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%"}}>📝 Versions {versions.length>0&&`(${versions.length})`}</button>
              <button onClick={()=>setShowTailor(true)} disabled={!profile.name} style={{...BP,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",background:"linear-gradient(135deg,#f59e0b,#ef4444)",opacity:profile.name?1:0.4}}>🎯 Tailor to JD</button>
              <button onClick={runScore} disabled={!profile.name} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",opacity:profile.name?1:0.4}}>{scoreLoad?"Scoring...":"📊 Score Resume"}</button>
              <button onClick={genInterview} disabled={!profile.name} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",opacity:profile.name?1:0.4}}>{interviewLoad?"Loading...":"🧠 Interview Prep"}</button>
              <button onClick={findJobs} disabled={!profile.name} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",opacity:profile.name?1:0.4}}>{jobsLoad?"Searching...":"🔍 Job Matches"}</button>
              <button onClick={()=>setShowLang(true)} disabled={!profile.name} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",opacity:profile.name?1:0.4}}>🌍 Translate</button>
              <button onClick={genShare} style={{...BG,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%"}}>{shareCopied?"✅ Link Copied!":"🔗 Share Link"}</button>
              <button onClick={()=>setShowChat(v=>!v)} style={{...BP,padding:"6px 10px",fontSize:11,justifyContent:"center",width:"100%",background:showChat?"linear-gradient(135deg,#22c55e,#16a34a)":"linear-gradient(135deg,#6366f1,#ec4899)"}}>💬 AI Chat {showChat?"(on)":""}</button>
              <p style={{fontSize:8,color:"rgba(255,255,255,.18)",textAlign:"center",marginTop:2}}>Ctrl+S save · Ctrl+P print · Ctrl+Z undo</p>
            </div>
          )}
        </nav>

        {/* ── SPLIT LAYOUT when filling profile ── */}
        {isFillStep ? (
          <div style={{flex:1,display:"flex",overflow:"hidden",gap:0}}>

            {/* Left: form panel */}
            <div style={{width:"42%",minWidth:320,display:"flex",flexDirection:"column",borderRight:"1px solid rgba(255,255,255,.07)",overflow:"hidden"}}>
              {/* Panel header */}
              <div style={{padding:"10px 16px 8px",borderBottom:"1px solid rgba(255,255,255,.05)",flexShrink:0}}>
                <h2 style={{fontSize:14,fontWeight:800}}>Fill Profile</h2>
                <div style={{display:"flex",gap:3,marginTop:5}}>
                  {steps.map((_,i)=><div key={i} style={{flex:1,height:2,borderRadius:2,background:i<=step?ACCENT:"rgba(255,255,255,.06)"}}/>)}
                </div>
              </div>
              {/* Scrollable form */}
              <div style={{flex:1,overflowY:"auto",padding:"14px 16px"}}>
                <ProfileForm profile={profile} upF={upF} upA={upA} addA={addA} rmA={rmA} moveA={moveA} setProfile={setProfile} rTpl={rTpl} sectionOrder={sectionOrder} setSectionOrder={setSectionOrder}/>
              </div>
              {/* Nav buttons */}
              <div style={{display:"flex",justifyContent:"space-between",padding:"10px 16px",borderTop:"1px solid rgba(255,255,255,.05)",flexShrink:0}}>
                <button onClick={()=>setStep(0)} style={{...BG,padding:"8px 16px",fontSize:12}}>← Templates</button>
                <button onClick={()=>setStep(2)} style={{...BP,padding:"8px 16px",fontSize:12}}>Preview →</button>
              </div>
            </div>

            {/* Right: live preview panel */}
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:"rgba(255,255,255,.01)"}}>
              {/* Panel header */}
              <div style={{padding:"10px 16px 8px",borderBottom:"1px solid rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:14,fontWeight:800}}>Live Preview</span>
                  <span style={{fontSize:10,background:`${ACCENT}20`,color:ACCENT,padding:"2px 8px",borderRadius:99,fontWeight:700}}>● Updates as you type</span>
                  <button
                    onClick={()=>{
                      setEditMode(v=>!v);
                      setTimeout(()=>{
                        try{
                          const doc=iframeRef.current?.contentDocument;
                          if(doc)doc.designMode=editMode?"off":"on";
                        }catch{}
                      },100);
                    }}
                    style={{...BG,padding:"3px 9px",fontSize:10,background:editMode?`${ACCENT}30`:"rgba(255,255,255,.05)",color:editMode?ACCENT:"rgba(255,255,255,.4)",border:`1px solid ${editMode?ACCENT:"rgba(255,255,255,.08)"}`}}>
                    ✏️ {editMode?"Editing":"Edit"}
                  </button>
                </div>
                <div style={{display:"flex",gap:6}}>
                  <button onClick={()=>setShowRM(true)} style={{...BG,padding:"5px 10px",fontSize:11}}><Ieye s={13}/> Full</button>
                  <button onClick={printR} style={{...BP,padding:"5px 10px",fontSize:11}}><Idl s={13}/> PDF</button>
                </div>
              </div>
              {/* Scrollable iframe */}
              <div style={{flex:1,overflow:"auto",padding:12}}>
                <div style={{background:"#fff",borderRadius:10,overflow:"hidden",border:`1px solid ${editMode?ACCENT:"rgba(255,255,255,.08)"}`,minHeight:"100%",transition:"border .2s"}}>
                  <iframe
                    ref={iframeRef}
                    key={editMode?undefined:pvKey}
                    srcDoc={resumeHTML}
                    onLoad={()=>{try{if(iframeRef.current?.contentDocument&&editMode)iframeRef.current.contentDocument.designMode="on";}catch{}}}
                    style={{width:"100%",height:"100%",minHeight:700,border:"none",display:"block"}}
                    sandbox={SANDBOX}
                  />
                </div>
                {editMode&&<p style={{fontSize:10,color:"rgba(255,255,255,.3)",textAlign:"center",marginTop:6}}>✏️ Click any text in the preview to edit it directly. Changes here don't sync back to the form.</p>}
              </div>
            </div>
          </div>

        ) : (
          /* ── NORMAL single-column layout ── */
          <main style={{flex:1,overflowY:"auto",padding:"20px clamp(14px,3vw,36px)"}}>
            <div style={{maxWidth:740,margin:"0 auto"}}>
              <div style={{marginBottom:18}}>
                <h1 style={{fontSize:18,fontWeight:800}}>{steps[step]}</h1>
                <div style={{display:"flex",gap:3,marginTop:7}}>
                  {steps.map((_,i)=><div key={i} style={{flex:1,height:2,borderRadius:2,background:i<=step?ACCENT:"rgba(255,255,255,.06)"}}/>)}
                </div>
              </div>
              {renderContent()}
              {mode!=="tools"&&(
                <div style={{display:"flex",justifyContent:"space-between",marginTop:20,paddingTop:12,borderTop:"1px solid rgba(255,255,255,.05)"}}>
                  <button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0} style={{...BG,opacity:step===0?0.3:1}}>← Back</button>
                  {step<2
                    ?<button onClick={()=>setStep(step+1)} style={BP}>Next →</button>
                    :<button onClick={mode==="portfolio"?dlPort:printR} style={BP}>{mode==="portfolio"?"Export":"Print PDF"}</button>
                  }
                </div>
              )}
            </div>
          </main>
        )}
      </div>

      {/* Resume modal */}
      {showRM&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.92)",backdropFilter:"blur(12px)",display:"flex",flexDirection:"column"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 15px",borderBottom:"1px solid rgba(255,255,255,.08)",flexShrink:0}}>
            <span style={{fontSize:13,fontWeight:700}}>Resume — {RESUME_TEMPLATES.find(t=>t.id===rTpl)?.name}</span>
            <button onClick={()=>setShowRM(false)} style={{background:"none",border:"none",color:"#fff",cursor:"pointer"}}><Ix s={20}/></button>
          </div>
          <div style={{flex:1,padding:10,display:"flex",justifyContent:"center"}}>
            <iframe srcDoc={resumeHTML} style={{width:850,maxWidth:"100%",height:"100%",border:"none",borderRadius:10,background:"#fff"}} sandbox={SANDBOX}/>
          </div>
        </div>
      )}

      {/* Portfolio modal */}
      {showPM&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.92)",backdropFilter:"blur(12px)",display:"flex",flexDirection:"column"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"9px 15px",borderBottom:"1px solid rgba(255,255,255,.08)",flexShrink:0}}>
            <span style={{fontSize:13,fontWeight:700}}>Portfolio — {pTpl}</span>
            <button onClick={()=>setShowPM(false)} style={{background:"none",border:"none",color:"#fff",cursor:"pointer"}}><Ix s={20}/></button>
          </div>
          <div style={{flex:1,padding:10,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <p style={{color:"rgba(255,255,255,.4)",fontSize:13}}>Portfolio preview available with npm run dev locally.</p>
          </div>
        </div>
      )}

      {/* ── Versions modal ── */}
      {showVer&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.88)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#0e0e12",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:28,maxWidth:500,width:"100%",maxHeight:"80vh",display:"flex",flexDirection:"column",position:"relative"}}>
            <button onClick={()=>setShowVer(false)} style={{position:"absolute",top:14,right:14,background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer"}}><Ix s={18}/></button>
            <h2 style={{fontSize:16,fontWeight:800,marginBottom:4}}>📝 Resume Versions</h2>
            <p style={{fontSize:11,color:"rgba(255,255,255,.35)",marginBottom:16}}>Save snapshots of your resume — switch between them anytime.</p>
            {/* Save current */}
            <div style={{display:"flex",gap:8,marginBottom:16}}>
              <input style={{...SI,flex:1}} value={verName} onChange={e=>setVerName(e.target.value)} placeholder={`Version ${versions.length+1} — e.g. "Google Application"`}/>
              <button onClick={saveVersion} style={{...BP,padding:"10px 16px",fontSize:12,whiteSpace:"nowrap"}}>💾 Save Now</button>
            </div>
            {/* Version list */}
            <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:8}}>
              {versions.length===0&&<p style={{color:"rgba(255,255,255,.25)",fontSize:12,textAlign:"center",padding:20}}>No versions saved yet</p>}
              {versions.map(ver=>(
                <div key={ver.id} style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:12,padding:"12px 14px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:13,fontWeight:700,color:"#fff",marginBottom:2}}>{ver.name}</p>
                    <p style={{fontSize:10,color:"rgba(255,255,255,.35)"}}>{ver.ts} · {ver.rTpl} template</p>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0}}>
                    <button onClick={()=>loadVersion(ver)} style={{...BP,padding:"5px 12px",fontSize:11}}>Load</button>
                    <button onClick={()=>deleteVersion(ver.id)} style={{...BG,padding:"5px 10px",fontSize:11,color:"#ef4444"}}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Interview prep modal ── */}
      {showInterview&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.88)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#0e0e12",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:28,maxWidth:580,width:"100%",maxHeight:"85vh",display:"flex",flexDirection:"column",position:"relative"}}>
            <button onClick={()=>setShowInterview(false)} style={{position:"absolute",top:14,right:14,background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer"}}><Ix s={18}/></button>
            <h2 style={{fontSize:16,fontWeight:800,marginBottom:4}}>🧠 Interview Q&A Prep</h2>
            <p style={{fontSize:11,color:"rgba(255,255,255,.35)",marginBottom:16}}>AI-generated questions + model answers based on your resume.</p>
            {interviewLoad&&(
              <div style={{textAlign:"center",padding:"40px 20px"}}>
                <div style={{fontSize:36,marginBottom:12,animation:"spin 1s linear infinite",display:"inline-block"}}>🧠</div>
                <p style={{color:ACCENT,fontSize:13,fontWeight:600}}>Generating your questions…</p>
                <p style={{color:"rgba(255,255,255,.3)",fontSize:11,marginTop:4}}>This takes about 10 seconds</p>
                <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
              </div>
            )}
            {interviewQs&&!interviewLoad&&(
              (interviewQs.technical?.length||interviewQs.behavioral?.length||interviewQs.roleSpecific?.length)
              ? <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:14}}>
                  {[["🔧 Technical",interviewQs.technical],["🤝 Behavioral",interviewQs.behavioral],["🎯 Role-Specific",interviewQs.roleSpecific]].map(([label,qs])=>(
                    qs?.length ? (
                      <div key={label}>
                        <p style={{fontSize:11,fontWeight:700,color:ACCENT,marginBottom:8,letterSpacing:.5}}>{label}</p>
                        {qs.map((qa,i)=>(
                          <div key={i} style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.06)",borderRadius:10,padding:"10px 13px",marginBottom:8}}>
                            <p style={{fontSize:12,fontWeight:700,color:"#fff",marginBottom:5}}>Q: {qa.q}</p>
                            <p style={{fontSize:11,color:"rgba(255,255,255,.55)",lineHeight:1.6}}>A: {qa.a}</p>
                          </div>
                        ))}
                      </div>
                    ) : null
                  ))}
                </div>
              : <div style={{textAlign:"center",padding:30,color:"rgba(255,255,255,.35)"}}>
                  <p style={{fontSize:28,marginBottom:8}}>😕</p>
                  <p style={{fontSize:13}}>Couldn't generate questions. Try again.</p>
                  <button onClick={genInterview} style={{...BP,padding:"8px 18px",fontSize:12,marginTop:12}}>Retry</button>
                </div>
            )}
          </div>
        </div>
      )}

      {/* ── Job matches modal ── */}
      {showJobs&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.88)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#0e0e12",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:28,maxWidth:560,width:"100%",maxHeight:"85vh",display:"flex",flexDirection:"column",position:"relative"}}>
            <button onClick={()=>setShowJobs(false)} style={{position:"absolute",top:14,right:14,background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer"}}><Ix s={18}/></button>
            <h2 style={{fontSize:16,fontWeight:800,marginBottom:4}}>🔍 Job Matches for You</h2>
            <p style={{fontSize:11,color:"rgba(255,255,255,.35)",marginBottom:16}}>AI-matched roles based on your skills and experience.</p>
            {jobsLoad&&<div style={{textAlign:"center",padding:40,color:"rgba(255,255,255,.4)"}}>Finding your best matches…</div>}
            {jobs?.jobs&&!jobsLoad&&(
              jobs.jobs.length===0
              ? <div style={{textAlign:"center",padding:30,color:"rgba(255,255,255,.35)"}}>
                  <p style={{fontSize:28,marginBottom:8}}>🔍</p>
                  <p style={{fontSize:13}}>Couldn't find live listings right now.</p>
                  <p style={{fontSize:11,marginTop:4}}>Try again in a moment.</p>
                </div>
              :
              <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:8}}>
                {jobs.jobs.map((job,i)=>{
                  const mc=job.match>=85?"#22c55e":job.match>=70?"#f59e0b":"#6366f1";
                  return(
                    <div key={i} style={{background:"rgba(255,255,255,.03)",border:`1px solid ${mc}25`,borderRadius:12,padding:"12px 14px",display:"flex",gap:12,alignItems:"flex-start"}}>
                      <div style={{width:44,height:44,borderRadius:10,background:`${mc}18`,border:`2px solid ${mc}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:13,fontWeight:900,color:mc}}>{job.match}%</div>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"baseline",gap:8,marginBottom:3,flexWrap:"wrap"}}>
                          <span style={{fontSize:13,fontWeight:700,color:"#fff"}}>{job.title}</span>
                          <span style={{fontSize:11,color:"rgba(255,255,255,.4)"}}>{job.company}</span>
                        </div>
                        <p style={{fontSize:11,color:"rgba(255,255,255,.5)",marginBottom:7,lineHeight:1.5}}>{job.reason}</p>
                        <div style={{display:"flex",alignItems:"center",gap:5,marginTop:7,flexWrap:"wrap"}}>
                          {job.level&&<span style={{fontSize:9,padding:"2px 7px",borderRadius:99,background:`${mc}18`,color:mc,fontWeight:700}}>{job.level}</span>}
                          {job.location&&<span style={{fontSize:9,padding:"2px 7px",borderRadius:99,background:"rgba(255,255,255,.06)",color:"rgba(255,255,255,.4)",fontWeight:600}}>📍 {job.location}</span>}
                          {job.applyUrl&&(
                            <button onClick={()=>window.open(job.applyUrl,"_blank")}
                              style={{marginLeft:"auto",padding:"5px 14px",borderRadius:99,background:GRADIENT,color:"#fff",fontSize:11,fontWeight:700,border:"none",cursor:"pointer",fontFamily:"inherit"}}>
                              Apply Now →
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
      {showScore&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.88)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#0e0e12",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:28,maxWidth:480,width:"100%",position:"relative"}}>
            <button onClick={()=>setShowScore(false)} style={{position:"absolute",top:14,right:14,background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer",fontSize:18}}><Ix s={18}/></button>
            <h2 style={{fontSize:17,fontWeight:800,marginBottom:16}}>📊 Resume Score</h2>
            {scoreLoad&&<div style={{textAlign:"center",padding:30,color:"rgba(255,255,255,.4)"}}>Analysing your resume with AI…</div>}
            {score&&!scoreLoad&&(()=>{
              const overall=score.overall||0;
              const col=overall>=80?"#22c55e":overall>=60?"#f59e0b":"#ef4444";
              return(<>
                {/* Big score ring */}
                <div style={{display:"flex",alignItems:"center",gap:18,marginBottom:20}}>
                  <div style={{width:80,height:80,borderRadius:"50%",background:`${col}18`,border:`4px solid ${col}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <span style={{fontSize:26,fontWeight:900,color:col,lineHeight:1}}>{overall}</span>
                    <span style={{fontSize:9,color:"rgba(255,255,255,.4)"}}>/ 100</span>
                  </div>
                  <div>
                    <p style={{fontSize:13,fontWeight:600,color:"#fff",marginBottom:4}}>{score.strength||"Good overall!"}</p>
                    <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                      {Object.entries(score.sections||{}).map(([k,v])=>(
                        <span key={k} style={{fontSize:10,padding:"2px 8px",borderRadius:99,background:"rgba(255,255,255,.06)",color:"rgba(255,255,255,.6)"}}>
                          {k}: <strong style={{color:(v>=80?"#22c55e":v>=60?"#f59e0b":"#ef4444")}}>{v}</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Tips */}
                <div style={{background:"rgba(255,255,255,.03)",borderRadius:10,padding:14}}>
                  <p style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.4)",marginBottom:8,letterSpacing:.5}}>TIPS TO IMPROVE</p>
                  {(score.tips||[]).map((tip,i)=>(
                    <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                      <span style={{color:ACCENT,fontSize:13,flexShrink:0}}>→</span>
                      <p style={{fontSize:12,color:"rgba(255,255,255,.7)",lineHeight:1.5}}>{tip}</p>
                    </div>
                  ))}
                </div>
              </>);
            })()}
          </div>
        </div>
      )}

      {/* ── 🌍 Multi-language modal ── */}
      {showLang&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.88)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#0e0e12",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:28,maxWidth:520,width:"100%",maxHeight:"85vh",display:"flex",flexDirection:"column",position:"relative"}}>
            <button onClick={()=>{setShowLang(false);setLangResult(null);}} style={{position:"absolute",top:14,right:14,background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer"}}><Ix s={18}/></button>
            <h2 style={{fontSize:16,fontWeight:800,marginBottom:4}}>🌍 Translate Resume</h2>
            <p style={{fontSize:11,color:"rgba(255,255,255,.35)",marginBottom:16}}>AI translates your resume content into another language. Pick a language below.</p>
            {!langLoad&&!langResult&&(
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
                {[["🇩🇪","German"],["🇫🇷","French"],["🇪🇸","Spanish"],["🇯🇵","Japanese"],["🇨🇳","Chinese"],["🇸🇦","Arabic"],["🇮🇳","Hindi"],["🇧🇷","Portuguese"],["🇷🇺","Russian"],["🇰🇷","Korean"],["🇮🇹","Italian"],["🇳🇱","Dutch"]].map(([flag,lang])=>(
                  <button key={lang} onClick={()=>translateResume(lang)} style={{...BG,padding:"10px 8px",fontSize:12,justifyContent:"center",flexDirection:"column",gap:3,height:60}}>
                    <span style={{fontSize:20}}>{flag}</span><span>{lang}</span>
                  </button>
                ))}
              </div>
            )}
            {langLoad&&<div style={{textAlign:"center",padding:"40px 20px"}}><div style={{fontSize:36,marginBottom:12,display:"inline-block",animation:"spin 1.5s linear infinite"}}>🌐</div><p style={{color:ACCENT,fontSize:13,fontWeight:600}}>Translating to {langTarget}…</p><p style={{color:"rgba(255,255,255,.3)",fontSize:11,marginTop:4}}>~15 seconds</p><style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style></div>}
            {langResult&&!langLoad&&(()=>{
              if(langResult.error)return(
                <div style={{textAlign:"center",padding:30}}>
                  <p style={{fontSize:28,marginBottom:8}}>😕</p>
                  <p style={{color:"rgba(255,255,255,.6)",fontSize:13}}>Translation failed. Try again.</p>
                  <button onClick={()=>setLangResult(null)} style={{...BP,padding:"8px 18px",fontSize:12,marginTop:12}}>← Back</button>
                </div>
              );
              const tHTML=rTpl==="harshibar"?buildHarshibarHTML(langResult.profile,accent):rTpl==="tccv"?buildTCCVHTML(langResult.profile,accent):rTpl==="paracol"?buildParacolHTML(langResult.profile,accent):buildIndianHTML(langResult.profile,accent);
              return(<div style={{flex:1,display:"flex",flexDirection:"column",gap:12,overflow:"hidden"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <p style={{color:"#22c55e",fontSize:13,fontWeight:700}}>✓ Translated to {langResult.lang}</p>
                  <div style={{display:"flex",gap:7}}>
                    <button onClick={()=>{pushProfile(langResult.profile);setShowLang(false);setLangResult(null);}} style={{...BP,padding:"6px 14px",fontSize:12}}>Apply</button>
                    <button onClick={()=>{const b=new Blob([tHTML],{type:"text/html"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`resume-${langResult.lang.toLowerCase()}.html`;a.click();}} style={{...BG,padding:"6px 14px",fontSize:12}}>⬇ Download</button>
                    <button onClick={()=>setLangResult(null)} style={{...BG,padding:"6px 10px",fontSize:12}}>← Back</button>
                  </div>
                </div>
                <div style={{flex:1,overflow:"auto",background:"#fff",borderRadius:10,minHeight:300}}>
                  <iframe srcDoc={tHTML} style={{width:"100%",height:"100%",minHeight:420,border:"none"}} sandbox={SANDBOX}/>
                </div>
              </div>);
            })()}
          </div>
        </div>
      )}

      {/* ── 🎯 Tailor full resume modal ── */}
      {showTailor&&(
        <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.88)",backdropFilter:"blur(16px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{background:"#0e0e12",border:"1px solid rgba(255,255,255,.08)",borderRadius:20,padding:28,maxWidth:520,width:"100%",position:"relative"}}>
            <button onClick={()=>setShowTailor(false)} style={{position:"absolute",top:14,right:14,background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer"}}><Ix s={18}/></button>
            <h2 style={{fontSize:16,fontWeight:800,marginBottom:4}}>🎯 Tailor Entire Resume to Job</h2>
            <p style={{fontSize:11,color:"rgba(255,255,255,.35)",marginBottom:14}}>AI rewrites your bullets, summary and skill order to match the JD keywords. Your original is saved to Versions first.</p>
            <textarea style={{...SI,minHeight:160,resize:"vertical",marginBottom:12}} value={tailorJD} onChange={e=>setTailorJD(e.target.value)} placeholder="Paste the full job description here…"/>
            <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
              <button onClick={()=>setShowTailor(false)} style={{...BG,padding:"9px 18px"}}>Cancel</button>
              <button onClick={async()=>{await saveVersion();tailorFull();}} disabled={!tailorJD.trim()||tailorLoad} style={{...BP,padding:"9px 18px",background:"linear-gradient(135deg,#f59e0b,#ef4444)",opacity:(!tailorJD.trim()||tailorLoad)?0.5:1}}>
                {tailorLoad?"Tailoring…":"🎯 Tailor Now"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── 💬 Floating AI Chat ── */}
      <div style={{position:"fixed",bottom:20,right:20,zIndex:8888,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:10}}>
        {showChat&&(
          <div style={{width:340,height:460,background:"#0e0e12",border:"1px solid rgba(255,255,255,.1)",borderRadius:18,display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 8px 40px rgba(0,0,0,.6)"}}>
            {/* Chat header */}
            <div style={{padding:"12px 16px",borderBottom:"1px solid rgba(255,255,255,.07)",display:"flex",alignItems:"center",justifyContent:"space-between",background:"rgba(99,102,241,.12)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:28,height:28,borderRadius:"50%",background:GRADIENT,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>✦</div>
                <div><p style={{fontSize:12,fontWeight:700}}>PortCraft AI</p><p style={{fontSize:9,color:"rgba(255,255,255,.4)"}}>Ask anything about your resume</p></div>
              </div>
              <button onClick={()=>setShowChat(false)} style={{background:"none",border:"none",color:"rgba(255,255,255,.4)",cursor:"pointer"}}><Ix s={15}/></button>
            </div>
            {/* Messages */}
            <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:8}}>
              {chatMsgs.length===0&&(
                <div style={{textAlign:"center",padding:"20px 0",color:"rgba(255,255,255,.3)"}}>
                  <p style={{fontSize:28,marginBottom:8}}>✦</p>
                  <p style={{fontSize:12}}>Ask me anything!</p>
                  {["Why is my score low?","Make my Cognizant bullet stronger","What's missing for a Google SWE role?","Suggest a better summary"].map(s=>(
                    <button key={s} onClick={()=>sendChat(s)} style={{display:"block",width:"100%",margin:"5px 0",padding:"6px 10px",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:8,color:"rgba(255,255,255,.6)",fontSize:11,cursor:"pointer",textAlign:"left",fontFamily:"inherit"}}>{s}</button>
                  ))}
                </div>
              )}
              {chatMsgs.map((m,i)=>(
                <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
                  <div style={{maxWidth:"85%",padding:"8px 11px",borderRadius:m.role==="user"?"12px 12px 2px 12px":"12px 12px 12px 2px",background:m.role==="user"?ACCENT:"rgba(255,255,255,.07)",fontSize:12,lineHeight:1.5,color:"#fff"}}>
                    {m.text}
                  </div>
                </div>
              ))}
              {chatLoad&&<div style={{fontSize:12,color:"rgba(255,255,255,.4)",padding:"4px 0"}}>✦ Thinking…</div>}
            </div>
            {/* Input */}
            <div style={{padding:"10px 12px",borderTop:"1px solid rgba(255,255,255,.07)",display:"flex",gap:7}}>
              <input style={{...SI,flex:1,fontSize:12,padding:"8px 12px"}} value={chatInput} onChange={e=>setChatInput(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),sendChat(chatInput))}
                placeholder="Ask about your resume…"/>
              <button onClick={()=>sendChat(chatInput)} disabled={!chatInput.trim()||chatLoad} style={{...BP,padding:"8px 13px",fontSize:13,opacity:(!chatInput.trim()||chatLoad)?0.4:1}}>↑</button>
            </div>
          </div>
        )}
        <button onClick={()=>setShowChat(c=>!c)} style={{width:50,height:50,borderRadius:"50%",background:showChat?"#0e0e12":GRADIENT,border:showChat?"1px solid rgba(255,255,255,.15)":"none",color:"#fff",fontSize:22,cursor:"pointer",boxShadow:"0 4px 20px rgba(99,102,241,.4)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          {showChat?"✕":"✦"}
        </button>
      </div>
    </div>
  );
}
