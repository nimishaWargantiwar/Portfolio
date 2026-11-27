import React from 'react';
import { Sparkles, Code2, Server, Globe, Database, Terminal, Cpu, Bot } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      category: "Programming Languages",
      icon: Code2,
      skills: ["Java", "Python", "JavaScript", "C++", "C"]
    },
    {
      category: "Artificial Intelligence & LLM Integration",
      icon: Sparkles,
      skills: [
        "Large Language Models (LLMs)",
        "AI API Integration",
        "Context-Aware AI Applications",
        "RAG (Retrieval-Augmented Generation)",
        "Hybrid Retrieval (FAISS + BM25)",
        "Semantic Search & Embeddings",
        "Prompt Engineering",
        "Hallucination Guardrails & Validation",
        "LangChain"
      ]
    },
    {
      category: "Backend Development",
      icon: Server,
      skills: [
        "Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "Hibernate",
        "REST APIs",
        "Node.js",
        "Express.js",
        "Role-Based Access Control (RBAC)"
      ]
    },
    {
      category: "Frontend Development",
      icon: Globe,
      skills: [
        "React.js",
        "Tailwind CSS",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Responsive UI/UX"
      ]
    },
    {
      category: "Databases & Storage",
      icon: Database,
      skills: [
        "TiDB Cloud",
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "MinIO / S3 Object Storage"
      ]
    },
    {
      category: "Developer Tools & Cloud Deployment",
      icon: Terminal,
      skills: [
        "Git",
        "GitHub",
        "Docker",
        "Flyway",
        "Render",
        "Cloudflare Pages",
        "Automated Testing (PharmaTrack: 808 Tests)"
      ]
    },
    {
      category: "AI-Assisted Development Tools",
      icon: Bot,
      skills: [
        "Antigravity",
        "Claude Code",
        "Cursor",
        "AI-Assisted Development",
        "AI-Assisted Code Refactoring",
        "Automated Test Scaffolding"
      ]
    },
    {
      category: "Computer Science Fundamentals",
      icon: Cpu,
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Database Management Systems (DBMS)",
        "Operating Systems",
        "Computer Networks"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-accent/10 border border-accent/30 text-accent">
              Core Competencies
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Technical Skills</span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl">
            A comprehensive overview of my technical stack across full-stack software engineering, AI application development, and systems design.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-cyan-400 rounded-full mt-4"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const isAiCategory = category.category.includes("Artificial Intelligence");
            return (
              <div
                key={category.category}
                className={`fade-in delay-${Math.min(index + 1, 5)}`}
              >
                <div
                  className={`p-6 rounded-xl border card-hover transition-all duration-300 h-full ${
                    isAiCategory
                      ? 'glass border-accent/60 bg-gradient-to-br from-dark-900 via-dark-900 to-accent/10 shadow-lg shadow-accent/5'
                      : 'glass border-dark-700 hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${isAiCategory ? 'bg-accent/20 text-accent' : 'bg-dark-800 text-cyan-400'}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className={`text-lg font-bold ${isAiCategory ? 'text-accent' : 'text-white'}`}>
                      {category.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 ${
                          isAiCategory
                            ? 'bg-dark-800/90 border border-accent/30 text-cyan-300 hover:border-accent hover:text-white'
                            : 'bg-dark-800 border border-dark-600 text-gray-300 hover:border-accent hover:text-accent'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-xl border border-accent/30 bg-accent/5">
            <p className="text-accent font-semibold mb-2">Full-Stack Engineering</p>
            <p className="text-gray-400 text-sm">Enterprise-grade architecture with Java 17, Spring Boot, React.js, and strict RBAC workflows.</p>
          </div>
          <div className="glass p-6 rounded-xl border border-accent/30 bg-accent/5">
            <p className="text-accent font-semibold mb-2">Practical AI & LLM Systems</p>
            <p className="text-gray-400 text-sm">Context-aware conversational copilots, hybrid RAG pipelines, and deterministic response guardrails.</p>
          </div>
          <div className="glass p-6 rounded-xl border border-accent/30 bg-accent/5">
            <p className="text-accent font-semibold mb-2">Reliable Cloud Delivery</p>
            <p className="text-gray-400 text-sm">808 automated tests in PharmaTrack, Docker containerization, and cloud deployments on Render and Cloudflare.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
