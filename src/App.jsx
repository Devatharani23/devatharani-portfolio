
import React, { useEffect, useState } from "react";
import {
  ArrowUpRight, ArrowDown, ArrowRight, Github, Linkedin, Mail, Menu, X,
  House, UserRound, BriefcaseBusiness, Code2, GraduationCap, Sparkles,
  Cpu, Terminal, ExternalLink, Download, MapPin, Workflow, Layers3, Send
} from "lucide-react";

const nav = [
  ["Home", House], ["About", UserRound], ["Projects", BriefcaseBusiness],
  ["Skills", Code2], ["Journey", GraduationCap], ["Contact", Mail]
];

const projects = [
  {
    n:"01", title:"Growvia", type:"AI-POWERED JOB APPLICATION PLATFORM",
    desc:"A smart career platform that simplifies job searching through AI-driven resume analysis, job compatibility checks, application tracking, and personalized interview preparation.",
    tags:["React.js","Node.js","Express.js","MongoDB","OpenAI API"], accent:"violet", mark:"G"
  },
  {
    n:"02", title:"Weather Dashboard", type:"REAL-TIME WEATHER FORECAST APPLICATION",
    desc:"A responsive weather application that provides real-time weather information for searched cities, including temperature, weather conditions, humidity, wind speed, and forecast details.",
    tags:["React","JavaScript","CSS","REST API"], accent:"blue", mark:"☼"
  },
  {
    n:"03", title:"Anti-Theft Alarm System", type:"IOT-BASED SMART SECURITY SYSTEM · INTERNSHIP PROJECT · TWIRLTACT",
    desc:"An IoT-based security solution designed to detect unauthorized movement or tampering using sensors and trigger instant alerts through an MQTT communication system.",
    tags:["ESP8266","Arduino IDE","MQTT"], accent:"mint", mark:"⌁"
  },
  {
    n:"04", title:"Advanced Product Inventory & Order Tracking System", type:"SMARTER INVENTORY. SEAMLESS ORDER MANAGEMENT. ",
    desc:"A centralized inventory management solution designed to streamline product management, monitor stock levels, and track customer orders through an organized dashboard.",
    tags:["React.js","Node.js","Express.js","MongoDB"], accent:"amber", mark:"▤"
  },
  {
  n:"05",
  title:"WANDERLY",
  type:"SMART TRAVEL DISCOVERY & TRIP PLANNER · ONGOING",
  desc:"An ongoing project focused on building a smart travel platform that helps users discover destinations, explore travel options, and organize personalized trips through an intuitive planning experience.",
  tags:["React.js","JavaScript","CSS","Travel Planning"],
  accent:"violet",
  mark:"✈"
}

];

const skillGroups = [
  {name:"PROGRAMMING", items:["Python","JavaScript","SQL"]},
  {name:"FRONTEND", items:["React.js","HTML5","CSS3"]},
  {name:"BACKEND & DATA", items:["Node.js","Express.js","MongoDB Atlas"]},
  { name: "DATA ANALYSIS", items: ["Jupyter Notebook", "Tableau"] },
  {name:"IOT & TOOLS", items:["MQTT","ESP8266","Arduino","Git", "GitHub"]}
];

function CodeWindow(){
  return(
  <div className="code-window" aria-label="Decorative code editor">
      <div className="code-top">
        <div className="traffic"><i/><i/><i/></div>
        <span>devatharani.js</span>
        <span className="code-live">● BUILDING</span>
      </div>

      <pre>
        <span className="code-comment">// learning, building and growing</span>{"\n"}
        <b>const</b> developer = {"{"}{"\n"}
        {"  "}name: <em>"Devatharani"</em>,{"\n"}
        {"  "}focus: [<em>"Web Development"</em>, <em>"Python"</em>],{"\n"}
        {"  "}exploring: [<em>"AI/ML"</em>, <em>"IoT"</em>],{"\n"}
        {"  "}mindset: <em>"learn • build • improve"</em>{"\n"}
        {"}"};{"\n\n"}
        <b>function</b> <strong>buildProjects</strong>() {"{"}{"\n"}
        {"  "}<span className="code-purple">return</span> <em>"turn ideas into reality"</em>;{"\n"}
        {"}"}
      </pre>

      <div className="code-foot">
        <span><i/> Developer workspace</span>
        <span>UTF-8&nbsp; · &nbsp;JavaScript</span>
      </div>
    </div>
  );
}

function Sidebar({active,onNavigate,open,onClose}){
  return <aside className={`sidebar ${open?"sidebar-open":""}`}>
    <div className="side-brand"><a href="#home" onClick={e=>{e.preventDefault();onNavigate("Home")}}>D<span>.</span></a><button className="side-close" onClick={onClose}><X/></button></div>
    <div className="side-kicker">DIGITAL PORTFOLIO <span>2026</span></div>
    <nav className="side-nav">{nav.map(([label,Icon],i)=><button key={label} onClick={()=>onNavigate(label)} className={active===label?"active":""}><Icon size={17}/><span>{label}</span><small>0{i+1}</small></button>)}</nav>
    <div className="side-bottom">
      <div className="availability"><i/> OPEN TO OPPORTUNITIES</div>
      <div className="side-note">Curious mind.<br/><b>Builder's mindset.</b></div>
      <div className="side-social"><a href="https://github.com/Devatharani23/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/devatharani-it/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:devatharaniram23@gmail.com" aria-label="Email"><Mail/></a></div>
      <small className="side-copy">© DEVATHARANI R</small>
    </div>
  </aside>
}

export default function App(){
  const [active,setActive]=useState("Home");
  const [menu,setMenu]=useState(false);
  const [terminal,setTerminal]=useState(false);
  const [command,setCommand]=useState("");
  const [output,setOutput]=useState("Try: about · projects · skills · contact");

  const navigate=(name)=>{
    setActive(name); setMenu(false);
    document.getElementById(name.toLowerCase())?.scrollIntoView({behavior:"smooth",block:"start"});
  };

  useEffect(()=>{
    const ids=nav.map(([n])=>document.getElementById(n.toLowerCase())).filter(Boolean);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(nav.find(([n])=>n.toLowerCase()===entry.target.id)?.[0]||"Home")}),{rootMargin:"-35% 0px -55% 0px"});
    ids.forEach(el=>observer.observe(el)); return ()=>observer.disconnect();
  },[]);

  const runCommand=(e)=>{e.preventDefault();const c=command.trim().toLowerCase();const map={about:"I am an IT graduate exploring software development through practical projects.",projects:"Growvia · Weather Dashboard · IoT Anti-Theft Alarm · Library Management System",skills:"Python · JavaScript · React · SQL · Node.js · MongoDB · MQTT",contact:"Use the contact section to connect."};setOutput(map[c]||"Command not found. Try: about, projects, skills, contact");setCommand("");};

  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <Sidebar active={active} onNavigate={navigate} open={menu} onClose={()=>setMenu(false)}/>

    <main className="main-content">
      <header className="mobile-bar"><a href="#home" onClick={e=>{e.preventDefault();navigate("Home")}}>D<span>.</span></a><span>DEVATHARANI / PORTFOLIO</span><button onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button></header>

      <section className="hero section-wrap" id="home">
        <div className="hero-topline"><span><i/> OPEN TO ENTRY-LEVEL DEVELOPER ROLES</span><span>COIMBATORE, INDIA&nbsp; ↗</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> ASPIRING SOFTWARE DEVELOPER · 2026</div>
            <p className="hero-pretitle">HELLO, WORLD. I'M</p>
            <h1>Deva<span>tharani.</span></h1>
            <h2>From curiosity to code.<br/><em>From ideas to applications.</em></h2>
            <p className="hero-description">I'm an Information Technology graduate passionate about software development and emerging technologies.I build, experiment, and keep learning across web development, Python, Machine Learning, and connected technology.</p>
            <div className="hero-actions"><button className="btn-primary" onClick={()=>navigate("Projects")}>Explore my work <ArrowUpRight size={17}/></button><button className="btn-ghost" onClick={()=>navigate("Contact")}>Let's connect <Mail size={16}/></button></div>
            <div className="hero-stats"><div><b>04</b><span>FEATURED PROJECTS</span></div><div><b>01</b><span>INTERNSHIP PROJECT</span></div><div><b>∞</b><span>ROOM TO GROW</span></div></div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="visual-index">FIG. 01 <span>THE HUMAN BEHIND THE CODE</span></div>
            <img className="avatar" src="/avatar.png" alt="Devatharani's approved illustrated software engineer avatar"/>
            <div className="avatar-tag"><span>DEVATHARANI R</span><small>ASPIRING SOFTWARE DEVELOPER</small></div>
            <CodeWindow/>
            <div className="visual-cross cross-one">✳</div><div className="visual-cross cross-two">✧</div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div/><ArrowDown size={14}/><span>01 / 06</span></div>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-heading"><div><span className="section-number">01 — THE INTRODUCTION</span><h2>A little about<br/><em>the person behind it.</em></h2></div><p>Not claiming to know everything.<br/>Just serious about learning how to build well.</p></div>
        <div className="bento about-grid">
          <article className="panel about-main">
            <span className="panel-label">01 / WHO I AM</span>
            <div className="about-icon"><UserRound/></div>
            <h3>Hey, I'm Devatharani.</h3>
            <p>I'm an Information Technology graduate with a genuine interest in how technology works and what we can create with it. I enjoy exploring different areas of IT, experimenting with new ideas, and bringing concepts to life through projects. From web development to Machine Learning, I like discovering how different technologies come together to solve problems.</p><button className="text-link" onClick={()=>navigate("Contact")}>LET'S TALK <ArrowUpRight size={15}/></button>
            <div className="panel-watermark">HELLO.</div>
          </article>

          <article className="panel quote-panel">
            <span className="panel-label">MY APPROACH</span>
            <div className="quote-symbol">“</div>
            <h3>Understand deeply.<br/><em>Build thoughtfully.</em><br/>Improve constantly.</h3>
            <span className="quote-foot">A WORK IN PROGRESS, BY DESIGN.</span>
          </article>

          <article className="panel focus-panel">
            <span className="panel-label">AREAS OF INTEREST</span>

            <div className="focus-row">
              <span className="focus-icon"><Code2 /></span>
              <div><b>Full-Stack Development</b>
              <small>React · Node.js · Express.js · MongoDB</small>
              </div><ArrowUpRight /></div>

            <div className="focus-row">
              <span className="focus-icon"><Cpu /></span>
              <div><b>Programming & Machine Learning</b>
              <small>Python · SQL · NumPy · Pandas</small></div><ArrowUpRight />
            </div>

            <div className="focus-row">
              <span className="focus-icon"><Workflow /></span>
              <div>
                <b>IoT & Connected Technology</b>
                <small>MQTT · ESP8266 · Arduino</small>
              </div><ArrowUpRight />
            </div>
          </article>

          <article className="panel principle-panel">
            <span className="panel-label">THE GOAL</span>
            <div className="principle-big">Make<br/>useful<br/><em>things.</em></div>
            <span className="principle-mark"> D / 2026</span>
          </article>
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-heading"><div><span className="section-number">02 — SELECTED WORK</span><h2>Ideas turned into<br/><em>real projects.</em></h2></div><p>A selection of academic, personal and internship work.<br/>Each project is part of the learning process.</p></div>
        <div className="project-grid">{projects.map(p=><article className={`project-card ${p.accent}`} key={p.n}><div className="project-card-head"><span>{p.type}</span><span>{p.n}</span></div><div className="project-art"><div className="project-art-grid"/><strong>{p.mark}</strong><span className="art-orbit"/></div><div className="project-content"><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-card-foot"><span>PROJECT OVERVIEW</span><span className="project-arrow"><ArrowUpRight size={18}/></span></div></article>)}</div>
        <div className="project-note"><Sparkles size={16}/><span>More builds will appear here as I learn, experiment and ship.</span></div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <div className="section-heading"><div><span className="section-number">03 — THE TOOLKIT</span><h2>Tools I use.<br/><em>Skills I’m growing.</em></h2></div><p>A practical toolkit built through coursework,<br/>experimentation and project work.</p></div>
        <div className="skills-layout">
          <div className="skill-universe panel">
            <span className="panel-label">MY TECH UNIVERSE</span>
            <div className="universe-core">
              TECH<span>.</span>
            </div>
            <div className="universe-ring ur-one"/>
            <div className="universe-ring ur-two"/>
            <div className="skill-node node-python">PYTHON</div>
            <div className="skill-node node-react">REACT.JS</div>
            <div className="skill-node node-sql">SQL</div>
            <div className="skill-node node-js">JAVASCRIPT</div>
            <div className="skill-node node-iot">IoT</div>
            <div className="skill-node node-ai">AI / ML</div>
            <p>Learning is continuous. This stack will evolve with every project.</p>
          </div>
          <div className="skill-list">{skillGroups.map((g,i)=><div className="skill-group" key={g.name}><span>0{i+1} / {g.name}</span><div>{g.items.map(item=><b key={item}>{item}</b>)}</div></div>)}</div>
        </div>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <div className="section-heading"><div><span className="section-number">04 — THE JOURNEY</span><h2>Learning in motion.<br/><em>Building what's next.</em></h2></div><p>Every experience adds another layer.<br/>This is where the journey stands today.</p></div>
        <div className="journey-layout">
          <div className="journey-intro panel">
            <span className="panel-label">THE NEXT CHAPTER</span>
            <div className="journey-big">Open<br/>to <em>work.</em></div>
            <p>Seeking an entry-level role where curiosity, consistency and a willingness to learn can turn into meaningful contributions.</p>
            <span className="availability large"><i/> OPEN TO OPPORTUNITIES</span>
          </div>

         <div className="timeline">

  <article>
    <div className="timeline-date">2026</div>
    <div className="timeline-dot"/>
    <div className="timeline-copy">
      <span>EDUCATION</span>
      <h3>Information Technology Graduate</h3>
      <p>Graduate · 2026</p>
      <small>Academic foundation in computing, programming, and emerging technologies.</small>
    </div>
  </article>

  <article>
    <div className="timeline-date">INTERNSHIP</div>
    <div className="timeline-dot"/>
    <div className="timeline-copy">
      <span>INTERNSHIP · TWIRLTACT</span>
      <h3>IoT Anti-Theft Alarm System</h3>
      <p>Hands-on Internship Experience</p>
      <small>Hands-on experience in IoT development using ESP8266 and Arduino, with MQTT-based communication, sensor integration, and real-time event monitoring.</small>
    </div>
  </article>

<article>
  <div className="timeline-date">PROJECTS</div>
  <div className="timeline-dot"/>
  <div className="timeline-copy">
    <span>PROJECTS · DEVELOPMENT</span>
    <h3>Building Practical Applications</h3>
    <p>Personal & Academic Projects</p>

    <ul className="project-timeline-list">
      <li>Growvia</li>
      <li>Weather Dashboard</li>
      <li>Advanced Product Inventory & Order Tracking System</li>
      <li>WANDERLY <span>(Ongoing)</span></li>
    </ul>
  </div>
</article>

  <article>
    <div className="timeline-date">NOW</div>
    <div className="timeline-dot"/>
    <div className="timeline-copy">
      <span>NOW · NEXT CHAPTER</span>
      <h3>Ready to contribute</h3>
      <p>Open to entry-level opportunities</p>
      <small>Looking forward to applying my knowledge and contributing to software development projects.</small>
    </div>
  </article>

</div>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-shell"><div className="contact-glow"/><span className="section-number">05 — START A CONVERSATION</span><h2>Have a role<br/>or an idea?<br/><em>Let's connect.</em></h2><p>I’m actively looking for an opportunity to begin my professional journey. I’d be glad to talk about my projects, what I’m learning and how I can contribute.</p><div className="contact-actions"><a className="btn-primary" href="mailto:devatharaniram23@gmail.com?subject=Portfolio%20Enquiry">Send an email <Send size={16}/></a><a className="contact-social" href="https://github.com/Devatharani23" target="_blank" rel="noreferrer"><Github/> GitHub <ExternalLink size={13}/></a><a className="contact-social" href="https://www.linkedin.com/in/devatharani-it/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ExternalLink size={13}/></a></div><div className="contact-stamp">D.<small>DEVATHARANI<br/>PORTFOLIO / 2026</small></div></div>
        <footer className="site-footer"><span>© 2026 DEVATHARANI R</span><span>DESIGNED WITH INTENTION · BUILT WITH REACT</span><button onClick={()=>navigate("Home")}>BACK TO TOP ↑</button></footer>
      </section>
    </main>

    <button className="terminal-toggle" onClick={()=>setTerminal(!terminal)} aria-label="Open interactive portfolio terminal"><Terminal size={18}/><span>TRY TERMINAL</span></button>
    {terminal&&<div className="terminal-panel"><div className="terminal-head"><span><i/> DEV TERMINAL</span><button onClick={()=>setTerminal(false)}><X size={15}/></button></div><p className="terminal-muted">A tiny interactive way to explore this portfolio.</p><form onSubmit={runCommand}><span>visitor@dev:~$</span><input value={command} onChange={e=>setCommand(e.target.value)} placeholder="type about, projects, skills..." autoFocus/></form><div className="terminal-output">{output}</div></div>}
  </div>
}
