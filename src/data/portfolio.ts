export interface PipelineNode {
  id: string;
  label: string;
  detail: string;
  summary: string;
  color: string;
}

export interface SkillItem {
  name: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  color: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  type: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location?: string;
  description: string;
  highlights: string[];
}

export const siteMeta = {
  brand: "PS",
  name: "Poovarasan S",
  role: "Software Development Engineer",
  headline: "I build AI agents and real-time voice applications.",
  summary:
    "React, TypeScript, Node.js and enterprise AI applications across frontend and backend.",
  location: "Chennai, India",
  availability: "30 days notice",
  email: "poov7755@gmail.com",
  resumePath: "/Poovarasan_S_Resume%20.pdf",
  linkedin: "https://linkedin.com/in/poovarasan-s-13a8742b9",
  github: "https://github.com/PoovarasanSundaramoorthi",
} as const;

export const pipelineNodes: PipelineNode[] = [
  {
    id: "voice",
    label: "Voice",
    detail: "LiveKit · WebRTC · Twilio",
    summary: "Real-time bidirectional audio capture, SIP/Twilio dispatch, and low-latency WebRTC streams.",
    color: "#FF6B4A",
  },
  {
    id: "stt",
    label: "Speech-to-text",
    detail: "Deepgram · Multi-language STT",
    summary: "Streaming transcription with multi-language speech settings and provider routing.",
    color: "#4CC9F0",
  },
  {
    id: "rag",
    label: "RAG",
    detail: "Qdrant · Dataset retrieval",
    summary: "Vector knowledge-base ingestion, chunk retrieval testing, and grounded context injection.",
    color: "#7B6CF6",
  },
  {
    id: "llm",
    label: "LLM",
    detail: "OpenAI · Gemini · Bedrock",
    summary: "8+ LLM provider integrations with schema-driven agent config and MCP tool calling.",
    color: "#FF6B4A",
  },
  {
    id: "tts",
    label: "Text-to-speech",
    detail: "ElevenLabs · Cartesia",
    summary: "Expressive neural voice synthesis with ElevenLabs, Cartesia, and Kokoro/F5 TTS.",
    color: "#4CC9F0",
  },
  {
    id: "reply",
    label: "Reply",
    detail: "SSE · Socket.IO · LiveKit",
    summary: "Streaming token delivery, real-time voice playback, and Arize Phoenix trace logging.",
    color: "#7B6CF6",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "interface",
    title: "Interface",
    color: "#FF6B4A",
    summary: "Component architecture, visual workflow builders, and responsive UI systems.",
    items: [
      { name: "React", description: "5+ years building modular, production SPA & enterprise UIs." },
      { name: "TypeScript", description: "Strict type-safe frontend architecture and schema-driven forms." },
      { name: "JavaScript", description: "ES6+ async patterns, browser APIs, and performance tuning." },
      { name: "UmiJS", description: "Enterprise React framework powering multi-module AI platforms." },
      { name: "React Flow", description: "Visual multi-agent workflow orchestration and node editors." },
      { name: "Ant Design", description: "Complex enterprise tables, forms, and design system customization." },
      { name: "Tailwind CSS", description: "Rapid utility-first styling and responsive design systems." },
      { name: "Web Workers", description: "Off-main-thread bulk CSV validation for outbound batch calling." },
    ],
  },
  {
    id: "platform",
    title: "Platform",
    color: "#4CC9F0",
    summary: "Full-stack APIs, authentication, and backend service collaboration.",
    items: [
      { name: "Node.js", description: "Scalable backend services, middleware, and tooling." },
      { name: "Express", description: "RESTful API design, CRUD workflows, and auth guards." },
      { name: "Python", description: "AI orchestration services, evaluation scripts, and FastAPI backends." },
      { name: "FastAPI", description: "High-throughput endpoints for RAG retrieval and TTS/STT dispatch." },
      { name: "REST APIs", description: "Contract-first API integration with React Query & Axios." },
      { name: "JWT", description: "Token-based authentication and role-protected routes." },
      { name: "Webhooks", description: "Event-driven callbacks for telephony and async agent jobs." },
    ],
  },
  {
    id: "intelligence",
    title: "Intelligence",
    color: "#7B6CF6",
    summary: "Multi-provider LLM orchestration, RAG pipelines, and trace observability.",
    items: [
      { name: "AI agents", description: "End-to-end agent lifecycle, prompt tooling, and widget customization." },
      { name: "RAG", description: "Dataset ingestion, vector indexing, and retrieval evaluation." },
      { name: "MCP tools", description: "Model Context Protocol connectors for external enterprise tools." },
      { name: "OpenAI", description: "GPT models with structured outputs and encrypted key storage." },
      { name: "Gemini", description: "Google Gemini integration in multi-provider agent routing." },
      { name: "Bedrock", description: "AWS Bedrock enterprise model hosting and inference." },
      { name: "vLLM", description: "Self-hosted high-throughput LLM serving." },
      { name: "Arize Phoenix", description: "Span-level trace observability and latency inspection." },
      { name: "OpenTelemetry", description: "Distributed tracing across agent and voice pipelines." },
      { name: "LLM-as-a-judge", description: "Automated QA scorecards, pass rates, and review queues." },
    ],
  },
  {
    id: "realtime",
    title: "Real-time",
    color: "#4CC9F0",
    summary: "Low-latency voice, streaming chat, and vector/relational data stores.",
    items: [
      { name: "MongoDB", description: "Document modeling for agent configs, call logs, and MERN apps." },
      { name: "MySQL", description: "Relational schema design and transactional queries." },
      { name: "PostgreSQL", description: "Structured data persistence with SQLAlchemy." },
      { name: "Qdrant", description: "Vector similarity search powering enterprise RAG retrieval." },
      { name: "LiveKit", description: "WebRTC rooms and real-time voice agent widgets." },
      { name: "WebRTC", description: "Ultra-low-latency browser audio transport." },
      { name: "SSE", description: "Server-Sent Events for token-by-token streaming chat." },
      { name: "Socket.IO", description: "Bidirectional real-time event sync." },
      { name: "Twilio", description: "Outbound telephony and batch-calling integration." },
      { name: "SIP", description: "Voice trunk routing for enterprise telephony." },
      { name: "Deepgram", description: "Real-time multi-language speech-to-text." },
      { name: "ElevenLabs", description: "Natural neural text-to-speech synthesis." },
      { name: "Cartesia", description: "Ultra-fast streaming voice synthesis." },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ai-platform",
    index: "01",
    type: "AI platform",
    title: "Enterprise AI Agent and RAG Platform",
    summary:
      "Multi-agent configuration, dataset ingestion and retrieval testing, React Flow workflow builder, MCP connectors and streaming chat.",
    highlights: [
      "Integrated 8+ LLM providers (OpenAI, Gemini, AWS Bedrock, Azure OpenAI, Ollama, Zhipu, Moonshot, BAAI) with dynamic schema-driven forms and CryptoJS client-side key encryption.",
      "Built visual workflow orchestration with React Flow, custom MCP tool connectors, and RAG knowledge-base retrieval testing.",
      "Engineered streaming SSE chat and customizable embeddable agent widgets.",
    ],
    stack: ["React", "TypeScript", "UmiJS", "React Flow", "FastAPI", "Qdrant", "SSE", "MCP"],
    accent: "#FF6B4A",
  },
  {
    id: "voice-agent",
    index: "02",
    type: "Voice system",
    title: "Real-Time Voice Agent and Batch Calling",
    summary:
      "Multi-language speech settings, LiveKit voice widget, batch-call CSV validation, call history and recording analysis.",
    highlights: [
      "Built LiveKit WebRTC voice-agent widget with Deepgram STT and ElevenLabs, Cartesia, and Kokoro/F5 TTS dispatch mapping.",
      "Implemented Web Worker-based CSV validation for bulk Twilio/SIP outbound batch-calling campaigns.",
      "Delivered call history views with recording playback and transcript inspection.",
    ],
    stack: ["LiveKit", "WebRTC", "Web Workers", "Deepgram", "ElevenLabs", "Cartesia", "Twilio", "SIP"],
    accent: "#4CC9F0",
  },
  {
    id: "observability-qa",
    index: "03",
    type: "Observability",
    title: "Observability and Auto QA Scorecard",
    summary:
      "Arize Phoenix trace inspection and LLM-as-a-judge scorecards with pass rates and review queues.",
    highlights: [
      "Integrated Arize Phoenix spans and OpenTelemetry traces to surface step-by-step agent latency and tool calls.",
      "Built Auto QA Scorecard views powered by LLM-as-a-judge evaluation APIs.",
      "Surfaced aggregate pass rates, needs-review queues, and per-metric reasoning for QA teams.",
    ],
    stack: ["Arize Phoenix", "OpenTelemetry", "LLM-as-a-judge", "React", "TypeScript", "FastAPI", "MongoDB"],
    accent: "#7B6CF6",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "contus",
    period: "2025 — Present",
    company: "Contus Tech",
    role: "Software Development Engineer",
    location: "Chennai, India",
    description:
      "Own frontend architecture for an enterprise AI agent and voice platform. Integrated 8+ LLM providers. Collaborated on FastAPI and MongoDB endpoints.",
    highlights: [
      "Owned frontend architecture using React, TypeScript, UmiJS, Ant Design, and Tailwind CSS.",
      "Built LiveKit WebRTC voice widgets, React Flow workflow orchestration, and Arize Phoenix observability views.",
    ],
  },
  {
    id: "codetez",
    period: "2023 — 2024",
    company: "Codetez Technology",
    role: "MERN Stack Developer",
    description:
      "Built React modules and integrated Node.js and Express REST services, including authentication.",
    highlights: [
      "Developed responsive React.js modules with reusable UI component patterns.",
      "Built Node.js, Express.js, and MongoDB CRUD workflows, validation, and authentication.",
    ],
  },
  {
    id: "aviar",
    period: "2021 — 2023",
    company: "Aviar Technology Services",
    role: "MERN Stack Developer",
    description:
      "Built React features and data views, and integrated REST APIs with MongoDB.",
    highlights: [
      "Implemented interactive data views in React.js across production MERN web applications.",
      "Integrated Express REST APIs with MongoDB data models and resolved QA issues.",
    ],
  },
];

