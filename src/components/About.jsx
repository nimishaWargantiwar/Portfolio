import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-cyan-400 rounded-full"></div>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-1 gap-8 fade-in">
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a final-year B.E. Information Technology student at Pune Institute of Computer Technology (PICT) with a 9.62 CGPA.
              My background bridges strong computer science and software engineering fundamentals with hands-on full-stack development
              and practical AI application development.
            </p>
            
            <p>
              My technical expertise spans full-stack application development, secure API design, database architectures, and real-world AI integrations:
            </p>

            <ul className="space-y-3 text-base">
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">→</span>
                <span><strong>Languages & Core Fundamentals:</strong> Java, Python, JavaScript, C++, C, Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">→</span>
                <span><strong>Artificial Intelligence & LLMs:</strong> Practical LLM & AI API integration, conversational copilots, context-grounded reasoning, RAG architectures (Retrieval-Augmented Generation), hybrid search (FAISS vector store + BM25), reranking, prompt engineering, and deterministic response guardrails</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">→</span>
                <span><strong>Backend Development:</strong> Spring Boot, Spring Security, Spring Data JPA, Hibernate, Node.js, Express.js, RESTful APIs, five-role RBAC, and immutable audit logging</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">→</span>
                <span><strong>Frontend Engineering:</strong> React.js, Tailwind CSS, responsive web interfaces, and interactive dashboards</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">→</span>
                <span><strong>Databases & Cloud Storage:</strong> TiDB Cloud (distributed MySQL-compatible SQL), PostgreSQL, MySQL, MongoDB, and MinIO/S3 object storage</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">→</span>
                <span><strong>Testing, DevOps & Deployment:</strong> 808 automated unit and integration tests (JUnit, Mockito, Vitest), Docker containerization, Flyway database migrations, Render, and Cloudflare Pages</span>
              </li>
            </ul>

            <p className="pt-4 border-t border-dark-700">
              Through my major projects—most notably <strong>PharmaTrack</strong> (an enterprise AI-powered Pharmaceutical Manufacturing Execution System & Electronic Batch Records platform with 808 automated tests) and <strong>DocuMind AI</strong> (a hybrid RAG document intelligence application with Groq LLM integration)—I have demonstrated the ability to independently design, implement, test, and deploy complete applications that solve practical, real-world problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
