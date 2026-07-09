import ScrollReveal from './ScrollReveal'
import { Code2, Palette, Rocket, Handshake } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Dev',
    description: 'End-to-end web apps from frontend to backend, APIs to databases.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Pixel-perfect interfaces that feel intuitive and look stunning.',
  },
  {
    icon: Rocket,
    title: 'SaaS & AI',
    description: 'Scalable SaaS platforms and AI-powered apps that solve real problems.',
  },
  {
    icon: Handshake,
    title: 'Freelancing',
    description: 'Available for freelance projects — websites, web apps, and more.',
  },
]

export default function About() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-start">
          {/* Left Column — Image + Quick Stats */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              {/* Profile Image */}
              <div className="relative group max-w-[280px] sm:max-w-[320px] lg:max-w-none mx-auto">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent-1/20 via-accent-2/10 to-transparent blur-2xl group-hover:blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100" />
                <div className="relative rounded-3xl overflow-hidden border border-zinc-800/50">
                  <img
                    src="/profile.png"
                    alt="Bharath B — Full Stack Developer & Freelancer"
                    className="w-full aspect-[4/5] object-cover transition-all duration-500"
                    loading="lazy"
                    width="400"
                    height="500"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-3 max-w-[280px] sm:max-w-[320px] lg:max-w-none mx-auto">
                {[
                  { value: '7+', label: 'Projects' },
                  { value: 'SaaS', label: 'Products' },
                  { value: 'AI', label: 'Powered' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className="card text-center p-4 rounded-2xl border border-zinc-800/50 bg-surface-200/50 shimmer"
                    onMouseMove={handleMouseMove}
                  >
                    <div className="text-xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-[11px] text-zinc-500 uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column — Content */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <div className="space-y-8">
              <div>
                <span className="section-label">About</span>
                <h2 className="section-title">
                  Building the future,
                  <br />
                  <span className="gradient-text">one pixel at a time.</span>
                </h2>
              </div>

              <div className="space-y-5">
                <p className="text-zinc-300 text-lg leading-relaxed">
                  I'm Bharath — a full-stack developer and freelancer based in Chennai.
                  I recently graduated with a BCA and am currently pursuing my M.Sc. in Computer Science, while building production-grade web applications
                  that blend clean code with beautiful design.
                </p>
                <p className="text-zinc-500 leading-relaxed">
                  From SaaS platforms with complex RBAC systems to AI-powered tools and
                  responsive client websites, I've shipped real products that solve real problems.
                  I also take freelance projects — helping businesses and startups build their
                  digital presence from scratch.
                </p>
                <p className="text-zinc-500 leading-relaxed">
                  When I'm not coding, I'm exploring new technologies, designing interfaces,
                  or figuring out how to make the web a little more beautiful.
                </p>
              </div>


              {/* Highlights Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {highlights.map((item, i) => (
                  <ScrollReveal key={item.title} delay={i * 0.08}>
                    <div
                      className="card p-5 group cursor-default h-full shimmer"
                      onMouseMove={handleMouseMove}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-accent-1/5 border border-accent-1/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent-1/10 group-hover:border-accent-1/20 transition-all duration-300">
                          <item.icon size={18} className="text-accent-1" />
                        </div>
                        <div>
                          <h3 className="text-zinc-200 font-medium text-sm mb-1">{item.title}</h3>
                          <p className="text-zinc-550 text-xs leading-relaxed">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

