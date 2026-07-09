import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

// GitHub language colors
const langColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
}

// Curated projects with hand-written descriptions
const projects = [
  {
    name: 'FeeHub SaaS',
    description: 'A multi-tenant SaaS platform for educational fee management with role-based access control, automated billing, payment tracking, and admin dashboards.',
    tech: ['HTML', 'Node.js', 'MongoDB', 'RBAC'],
    language: 'HTML',
    github: 'https://github.com/Bhapee-2206/FeeHub-SaaS',
    live: 'https://feehub-saas.onrender.com',
    featured: true,
    category: 'SaaS',
  },
  {
    name: 'QuestGen AI',
    description: 'An AI-powered question paper generator that creates customized exam papers from uploaded content using machine learning and natural language processing.',
    tech: ['JavaScript', 'AI/ML', 'Node.js', 'Express'],
    language: 'JavaScript',
    github: 'https://github.com/Bhapee-2206/QuestGen-AI-',
    live: 'https://questgen-ai.onrender.com/',
    featured: true,
    category: 'AI',
  },
  {
    name: 'Legalizer',
    description: 'A legal document assistant that simplifies complex legal jargon into plain, understandable language — making law accessible to everyone.',
    tech: ['TypeScript', 'React', 'Vercel', 'AI'],
    language: 'TypeScript',
    github: 'https://github.com/Bhapee-2206/legalizer',
    live: 'https://legalizer.vercel.app',
    featured: true,
    category: 'AI',
  },
  {
    name: 'TripGenie',
    description: 'An AI-powered travel planner that generates personalized itineraries based on user preferences, budget, and interests for a smarter travel experience.',
    tech: ['TypeScript', 'React', 'Vercel', 'AI'],
    language: 'TypeScript',
    github: 'https://github.com/Bhapee-2206/TripGenie',
    live: 'https://trip-genie-ten.vercel.app',
    featured: true,
    category: 'AI',
  },
  {
    name: 'ReConnect',
    description: 'A real-time social connectivity platform enabling users to discover, connect, and collaborate with people in their community through shared interests.',
    tech: ['JavaScript', 'Node.js', 'MongoDB', 'Express'],
    language: 'JavaScript',
    github: 'https://github.com/Bhapee-2206/ReConnect',
    live: 'https://reconnect-9t5e.onrender.com/',
    featured: false,
    category: 'Full Stack',
  },
  {
    name: 'SCRMS',
    description: 'A Supply Chain & Resource Management System for tracking inventory, managing suppliers, and streamlining logistics operations with real-time insights.',
    tech: ['TypeScript', 'React', 'Node.js', 'Database'],
    language: 'TypeScript',
    github: 'https://github.com/Bhapee-2206/SCRMS',
    live: 'https://scrms.onrender.com/',
    featured: false,
    category: 'Full Stack',
  },
  {
    name: 'SK Constructions',
    description: 'A professional company website for a construction business — showcasing services, portfolio, and client testimonials with a modern responsive design.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    language: 'HTML',
    github: 'https://github.com/Bhapee-2206/SK-Constructions',
    live: null,
    featured: false,
    category: 'Freelance',
  },
]

function ProjectCard({ project, index }) {
  const langColor = langColors[project.language] || '#a1a1aa'
  const isFeatured = project.featured

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`${isFeatured ? 'project-card project-featured shimmer animated-border' : 'project-card shimmer'} flex flex-col`}
      onMouseMove={handleMouseMove}
    >
      <div className="p-5 sm:p-7 flex flex-col flex-1 relative z-10">
        {/* Top Row */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-medium tracking-widest uppercase text-zinc-650">
              {project.category}
            </span>
            {isFeatured && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-accent-1/10 text-accent-1 border border-accent-1/20">
                Featured
              </span>
            )}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 -m-2 rounded-lg text-zinc-500 hover:text-zinc-200 transition-colors"
            aria-label={`${project.name} on GitHub`}
          >
            <Github size={18} />
          </a>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-zinc-100 mb-3 tracking-tight group-hover:text-accent-1 transition-colors">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-zinc-500 text-sm leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md text-[11px] font-medium text-zinc-400 bg-surface-300/40 border border-zinc-800/40 hover:border-accent-1/25 hover:text-accent-1 transition-all"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-5 border-t border-zinc-800/30">
          <span className="flex items-center gap-2 text-xs text-zinc-550">
            <span className="lang-dot" style={{ backgroundColor: langColor }} />
            {project.language}
          </span>

          <div className="flex items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1"
            >
              Source
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-medium text-accent-1 hover:text-accent-3 transition-colors group"
              >
                Live Demo
                <ArrowUpRight size={12} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="py-20 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="section-label">Projects</span>
            <h2 className="section-title">
              Selected <span className="gradient-text">work</span>
            </h2>
            <p className="section-desc mx-auto">
              From SaaS platforms to AI-powered tools — real projects solving real problems.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Projects — 2x2 Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 0.08} direction="scale">
              <ProjectCard project={project} index={i} />
            </ScrollReveal>
          ))}
        </div>

        {/* Other Projects — 3-Column Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {others.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 0.08}>
              <ProjectCard project={project} index={i} />
            </ScrollReveal>
          ))}
        </div>

        {/* GitHub CTA */}
        <ScrollReveal>
          <div className="text-center mt-14">
            <a
              href="https://github.com/Bhapee-2206"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium text-zinc-400 border border-zinc-800 hover:border-accent-1/30 hover:text-accent-1 transition-all duration-300"
            >
              <Github size={16} />
              View all on GitHub
              <ArrowUpRight size={14} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

