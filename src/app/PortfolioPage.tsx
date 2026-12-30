"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const VoicePipelineScene = dynamic(() => import("./VoicePipelineScene"), {
  ssr: false,
  loading: () => <div className="scene-loading" aria-label="Loading voice pipeline visualization">Loading pipeline…</div>,
});

const nodes = [
  ["voice", "Voice", "LiveKit · WebRTC · Twilio"],
  ["stt", "Speech-to-text", "Deepgram · Multi-language STT"],
  ["rag", "RAG", "Qdrant · Dataset retrieval"],
  ["llm", "LLM", "OpenAI · Gemini · Bedrock"],
  ["tts", "Text-to-speech", "ElevenLabs · Cartesia"],
  ["reply", "Reply", "SSE · Socket.IO · LiveKit"],
] as const;

const skillGroups = [
  ["Interface", ["React", "TypeScript", "JavaScript", "UmiJS", "React Flow", "Ant Design", "Tailwind CSS", "Web Workers"]],
  ["Platform", ["Node.js", "Express", "Python", "FastAPI", "REST APIs", "JWT", "Webhooks"]],
  ["Intelligence", ["AI agents", "RAG", "MCP tools", "OpenAI", "Gemini", "Bedrock", "vLLM", "Arize Phoenix", "OpenTelemetry", "LLM-as-a-judge"]],
  ["Real-time", ["MongoDB", "MySQL", "PostgreSQL", "Qdrant", "LiveKit", "WebRTC", "SSE", "Socket.IO", "Twilio", "SIP", "Deepgram", "ElevenLabs", "Cartesia"]],
] as const;

export default function PortfolioPage() {
  const [selected, setSelected] = useState({ id: "llm", label: "LLM", detail: "OpenAI · Gemini · Bedrock" });
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setWebgl(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch { setWebgl(false); }
  }, []);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Poovarasan S, back to top">PS<span>.</span></a>
        <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
        <a className="topbar-email" href="mailto:poov7755@gmail.com">poov7755@gmail.com</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Software Development Engineer</p>
          <h1>Poovarasan S<span>.</span></h1>
          <p className="hero-role">I build AI agents and real-time voice applications.</p>
          <p className="hero-summary">React, TypeScript, Node.js and enterprise AI applications across frontend and backend.</p>
          <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <span>↓</span></a><a className="button-text" href="/Poovarasan_S_Resume%20.pdf" target="_blank" rel="noreferrer">View resume <span>↗</span></a></div>
          <div className="hero-meta"><p><span>Location</span>Chennai, India</p><p><span>Availability</span>30 days notice</p></div>
        </div>

        <div className="pipeline-panel" aria-label="Interactive AI voice pipeline">
          <div className="pipeline-heading"><div><span className="live-dot" /> Live agent pipeline</div><span>Drag to explore</span></div>
          {webgl ? <div className="scene-wrap"><VoicePipelineScene onSelect={(node) => setSelected({ id: node.id, label: node.label, detail: node.detail })} /></div> : (
            <div className="pipeline-fallback" role="img" aria-label="AI voice pipeline diagram">
              {nodes.map(([id, label, detail], index) => <button key={id} onClick={() => setSelected({ id, label, detail })} className={selected.id === id ? "active" : ""}><span>{index + 1}</span>{label}</button>)}
            </div>
          )}
          <div className="pipeline-detail" aria-live="polite"><span>{selected.id.toUpperCase()}</span><div><strong>{selected.label}</strong><p>{selected.detail}</p></div></div>
        </div>
      </section>

      <section className="about section" id="about"><div className="section-label"><span>01</span> About</div><div className="about-layout"><h2>Building the bridge between thoughtful interfaces and intelligent systems.</h2><div className="about-copy"><p>5+ years building scalable web and enterprise AI applications across frontend and backend.</p><p>My production work includes RAG pipelines, multi-agent workflows, real-time voice and chat systems, and LLM integrations.</p></div></div></section>

      <section className="skills section" id="skills"><div className="section-label"><span>02</span> Technical expertise</div><div className="skills-layout">
        {skillGroups.map(([title, items]) => <article className="skill-row" key={title}><h3>{title}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></article>)}
      </div></section>

      <section className="projects section" id="work"><div className="section-label"><span>03</span> Selected work</div><div className="project-list">
        <article className="project-row"><div className="project-index">01</div><div><p className="project-type">AI platform</p><h2>Enterprise AI Agent and RAG Platform</h2></div><p>Multi-agent configuration, dataset ingestion and retrieval testing, React Flow workflow builder, MCP connectors and streaming chat.</p></article>
        <article className="project-row"><div className="project-index">02</div><div><p className="project-type">Voice system</p><h2>Real-Time Voice Agent and Batch Calling</h2></div><p>Multi-language speech settings, LiveKit voice widget, batch-call CSV validation, call history and recording analysis.</p></article>
        <article className="project-row"><div className="project-index">03</div><div><p className="project-type">Observability</p><h2>Observability and Auto QA Scorecard</h2></div><p>Arize Phoenix trace inspection and LLM-as-a-judge scorecards with pass rates and review queues.</p></article>
      </div></section>

      <section className="experience section" id="experience"><div className="section-label"><span>04</span> Experience</div><div className="timeline">
        <article><time>2025 — Present</time><div><h2>Contus Tech</h2><h3>Software Development Engineer</h3><p>Own frontend architecture for an enterprise AI agent and voice platform. Integrated 8+ LLM providers. Collaborated on FastAPI and MongoDB endpoints.</p></div></article>
        <article><time>2023 — 2024</time><div><h2>Codetez Technology</h2><h3>MERN Stack Developer</h3><p>Built React modules and integrated Node.js and Express REST services, including authentication.</p></div></article>
        <article><time>2021 — 2023</time><div><h2>Aviar Technology Services</h2><h3>MERN Stack Developer</h3><p>Built React features and data views, and integrated REST APIs with MongoDB.</p></div></article>
      </div></section>

      <section className="education section"><div className="section-label"><span>05</span> Education</div><div className="education-row"><time>2016 — 2020</time><h2>B.E. Computer Science and Engineering</h2></div></section>

      <footer className="contact" id="contact"><p className="eyebrow"><span /> Open to suitable opportunities</p><h2>Let&apos;s build something<br />intelligent.</h2><a className="contact-link" href="mailto:poov7755@gmail.com">poov7755@gmail.com <span>↗</span></a><div className="footer-links"><a href="https://linkedin.com/in/poovarasan-s-13a8742b9" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/PoovarasanSundaramoorthi" target="_blank" rel="noreferrer">GitHub</a><span>Chennai, India · 30 days notice</span></div></footer>
    </main>
  );
}
