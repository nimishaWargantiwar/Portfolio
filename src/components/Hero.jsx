import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { config } from '../config';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-8 gradient-hero relative">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Content */}
        <div className="space-y-6 animate-fade-in">
          {/* Badge */}
          <div className="inline-block">
            <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs sm:text-sm font-medium">
              ✨ B.E. Information Technology @ PICT (Final Year)
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="block text-white">Nimisha</span>
            <span className="block text-gradient">Wargantiwar</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-2xl text-gray-300 font-light px-2">
            Full-Stack Developer | AI Application Developer
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-2 sm:pt-4 text-xs sm:text-base">
            <div className="flex flex-col">
              <span className="text-accent font-semibold text-base sm:text-lg">9.62</span>
              <span className="text-gray-400">CGPA @ PICT</span>
            </div>
            <div className="hidden sm:flex h-12 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent"></div>
            <div className="flex flex-col">
              <span className="text-accent font-semibold text-base sm:text-lg">Full-Stack</span>
              <span className="text-gray-400">Java, Python & React</span>
            </div>
            <div className="hidden sm:flex h-12 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent"></div>
            <div className="flex flex-col">
              <span className="text-accent font-semibold text-base sm:text-lg">AI Applications</span>
              <span className="text-gray-400">LLMs & RAG Systems</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed pt-2 sm:pt-4 px-2">
            Final-year Information Technology engineering student at PICT with a 9.62 CGPA and hands-on experience developing full-stack and AI-integrated applications using Java, Python, Spring Boot and React.js. Interested in building intelligent, secure and reliable software solutions through practical LLM integration and modern software engineering.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-6 sm:pt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-accent text-dark-900 rounded-lg font-semibold hover:bg-blue-400 btn-hover shadow-lg shadow-accent/20 text-sm sm:text-base"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href={config.GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 border border-gray-600 text-white rounded-lg font-semibold hover:border-accent hover:text-accent btn-hover text-sm sm:text-base"
            >
              <Github size={18} />
              GitHub
            </a>
            <a
              href={config.LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 border border-gray-600 text-white rounded-lg font-semibold hover:border-accent hover:text-accent btn-hover text-sm sm:text-base"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
            <a
              href={`mailto:${config.EMAIL}`}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 border border-gray-600 text-white rounded-lg font-semibold hover:border-accent hover:text-accent btn-hover text-sm sm:text-base"
            >
              <Mail size={18} />
              Email
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden sm:block absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll to explore</span>
            <svg
              className="w-5 h-5 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
