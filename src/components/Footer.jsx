import { Github, Mail, Heart } from 'lucide-react'

const links = [
  { icon: Github, href: 'https://github.com/Bhapee-2206', label: 'GitHub' },
  { icon: Mail, href: 'mailto:balakrishnanbharath546@gmail.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative" role="contentinfo">
      <div className="divider" />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Logo */}
          <span className="text-sm font-medium text-zinc-50 tracking-tight">
            bharath<span className="text-accent-1">.dev</span>
          </span>

          {/* Copyright */}
          <p className="text-xs text-zinc-600 flex items-center gap-1.5">
            © {new Date().getFullYear()} Bharath B · Built with
            <Heart size={11} className="text-accent-4 fill-accent-4" />
          </p>

          {/* Social */}
          <div className="flex items-center gap-2">
            {links.map(link => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-800/50 flex items-center justify-center text-zinc-600 hover:text-accent-1 hover:border-accent-1/20 transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
