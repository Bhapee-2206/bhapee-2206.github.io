import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const timeline = [
  {
    type: 'education',
    icon: GraduationCap,
    title: 'M.Sc. in Computer Science',
    org: 'TMG College of Arts and Science — Madras University',
    period: '2026 – Present',
    location: 'Chennai, India',
    points: [
      'Enrolled in post-graduate program specializing in advanced computer science, software design, and scalable systems.',
      'Analyzing advanced algorithms, software project management, and information security paradigms.',
    ],
  },
  {
    type: 'work',
    icon: Briefcase,
    title: 'Full Stack Development Intern',
    org: 'Livewire',
    period: 'Internship',
    location: 'Chennai, India',
    points: [
      'Built full-stack e-commerce web applications with dynamic, responsive UIs and scalable backends.',
      'Integrated secure payment gateways (Razorpay) for seamless online transactions.',
      'Designed responsive UI components with cross-browser compatibility and mobile-first approach.',
      'Architected database schemas, wrote optimized queries, and ensured data integrity across systems.',
      'Used Git for version control and followed agile development workflows.',
    ],
  },
  {
    type: 'education',
    icon: GraduationCap,
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'TMG College of Arts and Science — Madras University',
    period: '2023 – 2026',
    location: 'Chennai, India',
    points: [
      'Graduated with a comprehensive curriculum covering software engineering, object-oriented systems, and databases.',
      'Built robust academic projects involving SaaS role-based control, AI generation pipelines, and responsive interfaces.',
      'Mastered strong computer science fundamentals, data structures, and database normalization.',
    ],
  },
]


export default function Experience() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="section-label">Journey</span>
            <h2 className="section-title">
              Experience & <span className="gradient-text">Education</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-1/20 via-zinc-800 to-transparent" />

          {timeline.map((item, i) => {
            const isLeft = i % 2 === 0
            const isLast = i === timeline.length - 1

            return (
              <ScrollReveal
                key={item.title}
                direction="up"
                delay={i * 0.1}
              >
                <div className={`relative flex flex-col md:flex-row items-start md:items-center md:justify-between ${
                  isLast ? '' : 'mb-12 md:mb-16'
                } ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                  {/* Spacer */}
                  <div className="hidden md:block w-[calc(50%-2.5rem)]" />

                  {/* Node */}
                  <div className="absolute left-[19px] md:left-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 top-[26px] md:top-1/2">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-500 hover:scale-110 ${item.type === 'education'
                        ? 'bg-accent-2/10 border-accent-2/20 hover:border-accent-2/50'
                        : 'bg-accent-1/10 border-accent-1/20 hover:border-accent-1/50'
                      }`}>
                      <item.icon size={14} className={
                        item.type === 'education' ? 'text-accent-2' : 'text-accent-1'
                      } />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="w-full md:w-[calc(50%-2.5rem)] pl-14 md:pl-0">
                    <div
                      className="card p-5 sm:p-6 shimmer"
                      onMouseMove={handleMouseMove}
                    >
                      {/* Meta */}
                      <div className="flex items-center gap-3 text-xs text-zinc-650 mb-3">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={12} />
                          {item.period}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-zinc-700" />
                        <span className="flex items-center gap-1.5">
                          <MapPin size={12} />
                          {item.location}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-zinc-100 mb-1 tracking-tight">
                        {item.title}
                      </h3>
                      <p className={`text-sm font-medium mb-4 ${item.type === 'education' ? 'text-accent-2' : 'text-accent-1'
                        }`}>
                        {item.org}
                      </p>

                      <ul className="space-y-2.5">
                        {item.points.map((point, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-[13px] text-zinc-500 leading-relaxed">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${item.type === 'education' ? 'bg-accent-2/40' : 'bg-accent-1/40'
                              }`} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

      </div>
    </section>
  )
}
