import ScrollReveal from './ScrollReveal'

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend & Design',
    skills: ['React', 'Responsive Design', 'UI/UX', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Backend & Database',
    skills: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'REST APIs', 'RBAC'],
  },
  {
    title: 'Tools & Workflow',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render', 'Canva'],
  },
]

export default function Skills() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="section-label">Skills</span>
            <h2 className="section-title">
              Tech I work with<span className="gradient-text">.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <ScrollReveal key={group.title} delay={gi * 0.08}>
              <div 
                className="card p-7 h-full shimmer"
                onMouseMove={handleMouseMove}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-accent-1 to-accent-2" />
                  <h3 className="text-zinc-200 font-semibold text-base">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map(skill => (
                    <span
                      key={skill}
                      className="skill-pill px-4 py-2 rounded-full text-[13px] font-medium text-zinc-400 bg-surface-300/40 border border-zinc-800/40 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

