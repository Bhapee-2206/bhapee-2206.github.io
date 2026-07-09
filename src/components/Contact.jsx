import { Mail, Phone, MapPin, Download, Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'balakrishnanbharath546@gmail.com',
    href: 'mailto:balakrishnanbharath546@gmail.com',
    display: 'balakrishnanbharath546@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9345999260',
    href: 'tel:+919345999260',
    display: '+91 93459 99260',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Chennai, India',
    href: null,
    display: 'Chennai, India',
  },
]

export default function Contact() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-1/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="section-label">Contact</span>
            <h2 className="section-title">
              Let's build something
              <br />
              <span className="gradient-text">together.</span>
            </h2>
            <p className="section-desc mx-auto">
              Whether you have a project in mind, need a freelancer, or just want to say hi — I'd love to hear from you.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div 
            className="card rounded-3xl p-5 sm:p-8 md:p-12 shimmer"
            onMouseMove={handleMouseMove}
          >
            {/* Contact Items */}
            <div className="grid sm:grid-cols-3 gap-5 mb-10">
              {contactDetails.map(item => (
                <div
                  key={item.label}
                  className="group text-center p-6 rounded-2xl bg-surface-100/50 border border-zinc-800/30 hover:border-accent-1/15 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent-1/5 border border-accent-1/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-1/10 transition-colors">
                    <item.icon size={18} className="text-accent-1" />
                  </div>
                  <span className="block text-[11px] text-zinc-650 uppercase tracking-widest mb-1.5">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-zinc-300 hover:text-accent-1 transition-colors break-all font-medium relative z-10"
                    >
                      {item.display}
                    </a>
                  ) : (
                    <span className="text-sm text-zinc-300 font-medium relative z-10">{item.display}</span>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/Bharath CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto text-center"
              >
                <span>
                  <Download size={16} />
                  Download Resume
                </span>
              </a>
              <a
                href="mailto:balakrishnanbharath546@gmail.com"
                className="btn-outline flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Send size={15} />
                Send Email
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

