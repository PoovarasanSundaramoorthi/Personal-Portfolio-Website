"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneWrapper from "@/components/three/SceneWrapper";
import {
  experiences,
  pipelineNodes,
  PipelineNode,
  projects,
  ProjectItem,
  siteMeta,
  SkillGroup,
  SkillItem,
  skillGroups,
} from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useSceneCapabilities";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading" aria-label="Loading voice pipeline visualization">
      Loading 3D pipeline…
    </div>
  ),
});

const SkillsScene = dynamic(() => import("@/components/three/SkillsScene"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading" aria-label="Loading 3D skills constellation">
      Loading 3D skills…
    </div>
  ),
});

const ProjectsScene = dynamic(() => import("@/components/three/ProjectsScene"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading" aria-label="Loading 3D project showcase">
      Loading 3D showcase…
    </div>
  ),
});

export default function PortfolioPage() {
  const [selectedNode, setSelectedNode] = useState<PipelineNode>(pipelineNodes[3]);
  const [activeSkillGroup, setActiveSkillGroup] = useState<SkillGroup>(skillGroups[2]);
  const [activeSkill, setActiveSkill] = useState<SkillItem>(skillGroups[2].items[0]);
  const [activeProject, setActiveProject] = useState<ProjectItem>(projects[0]);
  const [detailOpen, setDetailOpen] = useState(false);

  const pageRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !pageRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".timeline-item", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".timeline",
          start: "top 82%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!detailOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDetailOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailOpen]);

  const handleSelectSkillGroup = (group: SkillGroup) => {
    setActiveSkillGroup(group);
    setActiveSkill(group.items[0]);
  };

  const handleSelectProject = (project: ProjectItem, openOverlay = false) => {
    setActiveProject(project);
    if (openOverlay) {
      setDetailOpen(true);
    }
  };

  const heroFallback = (
    <div className="pipeline-fallback" role="region" aria-label="AI voice pipeline diagram">
      {pipelineNodes.map((node, index) => (
        <button
          key={node.id}
          type="button"
          onClick={() => setSelectedNode(node)}
          className={selectedNode.id === node.id ? "active" : ""}
        >
          <span>{index + 1}</span>
          {node.label}
        </button>
      ))}
    </div>
  );

  const skillsFallback = (
    <div className="skills-fallback" role="region" aria-label="Technical expertise categories">
      {skillGroups.map((group) => (
        <button
          key={group.id}
          type="button"
          onClick={() => handleSelectSkillGroup(group)}
          className={activeSkillGroup.id === group.id ? "active" : ""}
        >
          <strong>{group.title}</strong>
          <span>{group.summary}</span>
        </button>
      ))}
    </div>
  );

  const projectsFallback = (
    <div className="projects-fallback" role="region" aria-label="Selected projects summary">
      {projects.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => handleSelectProject(project, true)}
          className={activeProject.id === project.id ? "active" : ""}
        >
          <span>{project.index}</span>
          <strong>{project.title}</strong>
        </button>
      ))}
    </div>
  );

  return (
    <main ref={pageRef}>
      <header className="topbar">
        <a className="brand" href="#top" aria-label={`${siteMeta.name}, back to top`}>
          {siteMeta.brand}
          <span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="topbar-email" href={`mailto:${siteMeta.email}`}>
          {siteMeta.email}
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow hero-stagger">
            <span /> {siteMeta.role}
          </p>
          <h1 className="hero-stagger">
            {siteMeta.name}
            <span>.</span>
          </h1>
          <p className="hero-role hero-stagger">{siteMeta.headline}</p>
          <p className="hero-summary hero-stagger">{siteMeta.summary}</p>
          <div className="hero-actions hero-stagger">
            <a className="button-primary" href="#work">
              Explore my work <span>↓</span>
            </a>
            <a
              className="button-text"
              href={siteMeta.resumePath}
              target="_blank"
              rel="noreferrer"
            >
              View resume <span>↗</span>
            </a>
          </div>
          <div className="hero-meta hero-stagger">
            <p>
              <span>Location</span>
              {siteMeta.location}
            </p>
            <p>
              <span>Availability</span>
              {siteMeta.availability}
            </p>
          </div>
        </div>

        <div className="pipeline-panel" aria-label="Interactive AI voice pipeline">
          <div className="pipeline-heading">
            <div>
              <span className="live-dot" /> Live agent pipeline
            </div>
            <span>Move mouse · Drag to orbit</span>
          </div>
          <SceneWrapper className="scene-wrap" fallback={heroFallback}>
            <HeroScene selectedId={selectedNode.id} onSelect={setSelectedNode} />
          </SceneWrapper>
          <div className="pipeline-detail" aria-live="polite">
            <span>{selectedNode.id.toUpperCase()}</span>
            <div>
              <strong>
                {selectedNode.label} · {selectedNode.detail}
              </strong>
              <p>{selectedNode.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-label">
          <span>01</span> About
        </div>
        <div className="about-layout">
          <h2>Building the bridge between thoughtful interfaces and intelligent systems.</h2>
          <div className="about-copy">
            <p>
              5+ years building scalable web and enterprise AI applications across frontend and
              backend.
            </p>
            <p>
              My production work includes RAG pipelines, multi-agent workflows, real-time voice and
              chat systems, and LLM integrations.
            </p>
          </div>
        </div>
      </section>

      <section className="skills section" id="skills">
        <div className="section-label">
          <span>02</span> Technical expertise
        </div>

        <div className="skills-interactive-grid">
          <div className="skills-stage" aria-label="Interactive 3D technology clusters">
            <div className="stage-header">
              <span>3D Tech Clusters</span>
              <span>Click a cluster to inspect</span>
            </div>
            <SceneWrapper className="skills-canvas-wrap" fallback={skillsFallback}>
              <SkillsScene
                activeGroupId={activeSkillGroup.id}
                onSelectGroup={handleSelectSkillGroup}
              />
            </SceneWrapper>
            <div className="skill-readout" aria-live="polite">
              <div className="skill-readout-tag">{activeSkillGroup.title}</div>
              <strong>{activeSkill.name}</strong>
              <p>{activeSkill.description}</p>
            </div>
          </div>

          <div className="skills-layout">
            {skillGroups.map((group) => (
              <article
                className={`skill-row ${activeSkillGroup.id === group.id ? "is-active" : ""}`}
                key={group.id}
              >
                <button
                  type="button"
                  className="skill-group-trigger"
                  onClick={() => handleSelectSkillGroup(group)}
                  aria-expanded={activeSkillGroup.id === group.id}
                >
                  {group.title}
                </button>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <button
                      type="button"
                      key={item.name}
                      className={`skill-pill ${activeSkill.name === item.name ? "active" : ""}`}
                      onMouseEnter={() => {
                        setActiveSkillGroup(group);
                        setActiveSkill(item);
                      }}
                      onFocus={() => {
                        setActiveSkillGroup(group);
                        setActiveSkill(item);
                      }}
                      onClick={() => {
                        setActiveSkillGroup(group);
                        setActiveSkill(item);
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section" id="work">
        <div className="section-label">
          <span>03</span> Selected work
        </div>

        <div className="projects-stage" aria-label="Interactive 3D project showcase">
          <div className="stage-header">
            <span>3D Project Showcase</span>
            <span>Select a project to transition camera</span>
          </div>
          <SceneWrapper className="projects-canvas-wrap" fallback={projectsFallback}>
            <ProjectsScene
              activeProjectId={activeProject.id}
              onSelectProject={(project) => handleSelectProject(project, true)}
            />
          </SceneWrapper>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className={`project-row ${activeProject.id === project.id ? "is-selected" : ""}`}
              key={project.id}
            >
              <div className="project-index">{project.index}</div>
              <div>
                <p className="project-type">{project.type}</p>
                <h2>{project.title}</h2>
                <div className="project-stack-inline">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-row-right">
                <p>{project.summary}</p>
                <div className="project-row-actions">
                  <button
                    type="button"
                    className="project-btn"
                    onClick={() => handleSelectProject(project, false)}
                  >
                    Focus 3D
                  </button>
                  <button
                    type="button"
                    className="project-btn primary"
                    onClick={() => handleSelectProject(project, true)}
                  >
                    Details ↗
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {detailOpen && (
          <div
            className="project-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setDetailOpen(false)}
          >
            <div className="project-modal" onClick={(e) => e.stopPropagation()}>
              <div className="project-modal-head">
                <span className="project-type">
                  {activeProject.index} · {activeProject.type}
                </span>
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setDetailOpen(false)}
                  aria-label="Close project details"
                >
                  ✕
                </button>
              </div>
              <h3 id="project-modal-title">{activeProject.title}</h3>
              <p className="modal-summary">{activeProject.summary}</p>
              <ul className="modal-highlights">
                {activeProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="modal-stack">
                {activeProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="experience section" id="experience">
        <div className="section-label">
          <span>04</span> Experience
        </div>
        <div className="timeline">
          {experiences.map((exp) => (
            <article className="timeline-item" key={exp.id}>
              <time>{exp.period}</time>
              <div>
                <h2>{exp.company}</h2>
                <h3>{exp.role}</h3>
                <p>{exp.description}</p>
                <ul className="timeline-highlights">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="education section">
        <div className="section-label">
          <span>05</span> Education
        </div>
        <div className="education-row">
          <time>2016 — 2020</time>
          <h2>B.E. Computer Science and Engineering</h2>
        </div>
      </section>

      <footer className="contact" id="contact">
        <p className="eyebrow">
          <span /> Open to suitable opportunities
        </p>
        <h2>
          Let&apos;s build something
          <br />
          intelligent.
        </h2>
        <a className="contact-link" href={`mailto:${siteMeta.email}`}>
          {siteMeta.email} <span>↗</span>
        </a>
        <div className="footer-links">
          <a href={siteMeta.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={siteMeta.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span>
            {siteMeta.location} · {siteMeta.availability}
          </span>
        </div>
      </footer>
    </main>
  );
}
