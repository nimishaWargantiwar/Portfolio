import React from 'react';
import { Github, ExternalLink, Activity, Sparkles } from 'lucide-react';
import { config } from '../config';

export default function Projects() {
  const projects = [
    {
      id: 1,
      number: "01",
      name: "PharmaTrack — AI-Powered Pharmaceutical MES & eBR",
      tagline: "AI-Integrated Manufacturing Execution System & Electronic Batch Records",
      description: "Developed an AI-integrated Pharmaceutical Manufacturing Execution System (MES) with Electronic Batch Records (eBR), featuring an LLM-powered Manufacturing Copilot and automated 12-section Batch Analysis reports. Built using Java, Spring Boot, React.js and TiDB Cloud, with secure role-based workflows, context-grounded AI responses, 808 automated tests and cloud deployment.",
      date: "November 2026",
      featured: true,
      badges: ["Featured Project", "AI-Integrated MES", "LLM Copilot", "Java 17 & Spring Boot", "808 Automated Tests", "Cloud Deployment"],
      techStack: [
        "Java 17",
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "Hibernate",
        "React.js",
        "JavaScript",
        "Tailwind CSS",
        "REST APIs",
        "LLM Integration",
        "TiDB Cloud",
        "MySQL",
        "Flyway",
        "Docker",
        "Render",
        "Cloudflare Pages"
      ],
      aiHighlights: [
        {
          title: "AI Manufacturing Copilot",
          desc: "Context-grounded conversational assistant enabling natural-language queries about manufacturing orders, batch states, yields, and operational metrics with persistent conversation history and secure, read-only role-based access."
        },
        {
          title: "AI Batch Analysis (12-Section Reports)",
          desc: "Automated workspace generating structured manufacturing intelligence reports analyzing eBR records, QC/QA gates, deviations, and CAPA. Incorporates deterministic validation and hallucination guardrails for decision-support insights without allowing AI to independently approve batches."
        }
      ],
      features: [
        "Product & master recipe management with bill of materials",
        "Sequential batch execution workflows & Electronic Batch Records (eBR)",
        "Quality Control (QC) testing & Quality Assurance (QA) release gates",
        "5-stage deviation & CAPA lifecycle with root cause tracking",
        "Raw material lot tracking, warehouse inventory & QR verification",
        "JWT authentication with 5-role RBAC (Operator, Supervisor, QA, QC, Admin)",
        "808 automated tests (684 backend unit/integration + 124 frontend)",
        "Human-controlled pharmaceutical quality decisions & advisory AI boundaries",
        "End-to-end batch traceability & QR code dossier lookups",
        "Cloud deployment (Cloudflare Pages + Docker on Render + TiDB Cloud)"
      ],
      github: config.PROJECTS.PHARMATRACK.GITHUB_URL,
      live: config.PROJECTS.PHARMATRACK.LIVE_URL,
      api: config.PROJECTS.PHARMATRACK.API_URL,
    },
    {
      id: 2,
      number: "02",
      name: "DocuMind AI — RAG-Based Document Intelligence System",
      tagline: "Document Intelligence & Context-Grounded Question Answering",
      description: "Developed an end-to-end Retrieval-Augmented Generation (RAG) application using Python for intelligent multi-document analysis and context-grounded question answering. Implemented hybrid retrieval combining FAISS vector similarity search and BM25 keyword matching, intelligent reranking, history-aware query reformulation and LLM inference through the Groq API, with page-level citations and hallucination guardrails.",
      date: "September 2026",
      featured: true,
      badges: ["Featured Project", "Hybrid RAG", "Groq LLM", "FAISS & BM25", "Python & Streamlit"],
      techStack: [
        "Python 3.10+",
        "Streamlit",
        "LangChain",
        "Groq API",
        "FAISS",
        "HuggingFace",
        "Sentence-Transformers",
        "BM25",
        "PyPDF2"
      ],
      aiHighlights: [
        {
          title: "Hybrid Retrieval & Reranking",
          desc: "Combines 384-dimensional dense vector embeddings (sentence-transformers + FAISS) with BM25 keyword matching, followed by intelligent reranking to prioritize the most relevant context chunks for LLM synthesis."
        },
        {
          title: "Grounded LLM Q&A & Evaluation",
          desc: "Groq API integration with history-aware query reformulation, page-level source citations, hallucination guardrails refusing unsupported queries, and built-in quantitative RAG evaluation metrics."
        }
      ],
      features: [
        "Multi-PDF concurrent upload and semantic chunking with metadata preservation",
        "Hybrid retrieval combining dense vector similarity (FAISS) and lexical search (BM25)",
        "Intelligent reranking of candidate passages prior to LLM context assembly",
        "LLM inference via Groq API with history-aware conversational context",
        "Document intelligence: automated summaries, key takeaways, and entity extraction",
        "Evidence-level citations referencing exact document sources and page numbers",
        "Deterministic hallucination guardrails refusing queries outside document scope",
        "RAG evaluation dashboard measuring retrieval quality and answer groundedness"
      ],
      github: config.PROJECTS.DOCUMIND_AI.GITHUB_URL,
      live: config.PROJECTS.DOCUMIND_AI.LIVE_URL,
      api: null,
    },
    {
      id: 3,
      number: "03",
      name: "VaultX",
      tagline: "Secure Document Management & Intelligent Document Engine",
      description: "Built a full-stack document management platform with role-based access control, document search, bundling, and expiring shareable links using Spring Boot, React.js, PostgreSQL, and MinIO/S3 object storage.",
      date: "June 2026",
      featured: false,
      badges: ["Full-Stack Application", "Spring Boot & React", "Object Storage"],
      techStack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "React.js", "MinIO/S3", "Tailwind CSS"],
      features: [
        "Role-based access control (RBAC)",
        "Document search & indexing",
        "Document bundling & categorization",
        "Automatic text extraction",
        "Duplicate-document detection",
        "PDF merge and split operations",
        "Expiring share links with token verification",
        "Configurable download limits & security"
      ],
      github: config.PROJECTS.VAULTX.GITHUB_URL,
      live: config.PROJECTS.VAULTX.LIVE_URL,
      api: null,
    },
    {
      id: 4,
      number: "04",
      name: "PICT Smart CIE",
      tagline: "Continuous Internal Evaluation Platform",
      description: "Built a MERN application to digitize Continuous Internal Evaluation with role-based authentication for faculty and admin users and rubric-based grading modules.",
      date: "February 2026 – April 2026",
      featured: false,
      badges: ["Full-Stack MERN", "Academic System", "Dockerized"],
      techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Docker"],
      features: [
        "Faculty & admin role-based authentication",
        "Rubric-based multi-criteria grading",
        "Automated Excel report generation",
        "Automated PDF report exports",
        "Dockerized container deployment",
        "Curriculum outcome mapping",
        "Auditable evaluation workflows",
        "Secure student data management"
      ],
      github: config.PROJECTS.CIE.GITHUB_URL,
      live: config.PROJECTS.CIE.LIVE_URL,
      api: null,
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-accent/10 border border-accent/30 text-accent">
              Engineering Portfolio
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl">
            Real-world full-stack and AI-integrated applications showcasing enterprise system architecture, practical LLM integrations, and rigorous software engineering.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-cyan-400 rounded-full mt-4"></div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`fade-in delay-${Math.min(index + 1, 5)}`}
            >
              <div
                className={`grid md:grid-cols-5 gap-8 items-start ${
                  project.featured
                    ? 'glass p-8 rounded-xl border border-accent/40 bg-gradient-to-br from-dark-900 via-dark-900 to-dark-800 shadow-xl shadow-accent/5'
                    : 'glass p-8 rounded-xl border border-dark-700'
                }`}
              >
                {/* Project Number & Info */}
                <div className="md:col-span-2">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-3xl font-bold ${
                          project.featured ? 'text-accent' : 'text-gray-500'
                        }`}
                      >
                        {project.number}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/15 border border-accent/40 text-accent rounded-full text-xs font-semibold">
                          <Sparkles size={12} />
                          Featured AI & Full-Stack
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1 leading-snug">
                        {project.name}
                      </h3>
                      <p className="text-accent text-sm font-medium mb-2">
                        {project.tagline}
                      </p>
                      <p className="text-gray-400 text-xs mb-3">{project.date}</p>
                    </div>

                    {/* Project Badges */}
                    {project.badges && (
                      <div className="flex flex-wrap gap-1.5 pb-1">
                        {project.badges.map((badge) => (
                          <span
                            key={badge}
                            className="px-2 py-0.5 rounded text-[11px] font-medium bg-dark-800/90 text-cyan-300 border border-cyan-500/20"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="pt-2">
                      <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2.5">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-dark-800 border border-dark-600 text-gray-300 rounded text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-2.5 pt-4">
                      {project.github && project.github !== "#" && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent text-dark-900 rounded-lg font-semibold hover:bg-blue-400 transition-colors duration-300 text-sm"
                          aria-label={`GitHub repository for ${project.name}`}
                        >
                          <Github size={16} />
                          GitHub
                        </a>
                      )}
                      {project.live && project.live !== "#" && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 border border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors duration-300 text-sm"
                          aria-label={`Live demo for ${project.name}`}
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                      {project.api && (
                        <a
                          href={project.api}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 border border-cyan-400/40 text-cyan-300 rounded-lg font-medium hover:bg-cyan-400/10 transition-colors duration-300 text-xs"
                          aria-label={`Backend API for ${project.name}`}
                          title="Production backend REST API health probe"
                        >
                          <Activity size={14} className="text-cyan-400" />
                          Backend API
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Features & AI Highlights */}
                <div className="md:col-span-3 space-y-5">
                  {/* Dedicated AI Capabilities Block (if available) */}
                  {project.aiHighlights && (
                    <div className="p-4 rounded-xl bg-accent/5 border border-accent/25 space-y-3">
                      <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-accent" />
                        <h4 className="text-sm font-bold text-accent uppercase tracking-wider">
                          Key AI Capabilities
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {project.aiHighlights.map((ai) => (
                          <div
                            key={ai.title}
                            className="bg-dark-900/80 p-3 rounded-lg border border-dark-700/80"
                          >
                            <p className="text-white text-sm font-semibold mb-1">
                              {ai.title}
                            </p>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              {ai.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Core Features */}
                  <div className="space-y-3">
                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                      {project.aiHighlights ? "System & Full-Stack Capabilities" : "Key Features"}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-2.5">
                          <span className="text-accent mt-0.5 flex-shrink-0 text-sm font-bold">
                            ✓
                          </span>
                          <span className="text-gray-300 text-xs sm:text-sm leading-snug">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
