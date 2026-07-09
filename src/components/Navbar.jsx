import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText, Palette } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

const themes = [
  {
    name: 'Cosmic Violet',
    colorClass: 'bg-violet-400',
    colors: {
      '--accent-1': '#a78bfa',
      '--accent-2': '#818cf8',
      '--accent-3': '#67e8f9',
      '--accent-4': '#f0abfc',
    }
  },
  {
    name: 'Emerald Aurora',
    colorClass: 'bg-emerald-400',
    colors: {
      '--accent-1': '#34d399',
      '--accent-2': '#059669',
      '--accent-3': '#60a5fa',
      '--accent-4': '#34d399',
    }
  },
  {
    name: 'Cyberpunk Rose',
    colorClass: 'bg-rose-400',
    colors: {
      '--accent-1': '#fb7185',
      '--accent-2': '#db2777',
      '--accent-3': '#fbbf24',
      '--accent-4': '#fb7185',
    }
  },
  {
    name: 'Solar Flare',
    colorClass: 'bg-orange-400',
    colors: {
      '--accent-1': '#fb923c',
      '--accent-2': '#ea580c',
      '--accent-3': '#facc15',
      '--accent-4': '#fb923c',
    }
  }
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [activeThemeIndex, setActiveThemeIndex] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers = []
    navLinks.forEach(({ href }) => {
      const id = href.replace('#', '')
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(id) },
        { rootMargin: '-30% 0px -60% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setIsOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const selectTheme = (idx) => {
    setActiveThemeIndex(idx)
    const nextTheme = themes[idx]
    Object.entries(nextTheme.colors).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value)
    })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollTo(e, '#home')}
            className="relative z-10 group"
          >
            <span className="text-lg font-semibold text-zinc-50 tracking-tight">
              bharath
              <span className="text-accent-1 transition-colors duration-500">.dev</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                className={`relative px-3 py-1.5 text-[13px] font-medium transition-all duration-300 rounded-full ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-zinc-50'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {activeSection === link.href.replace('#', '') && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-surface-300 rounded-full"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {/* Theme switcher dots */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-800/40 bg-zinc-900/10">
              <Palette size={13} className="text-zinc-500 mr-1" />
              {themes.map((t, idx) => (
                <button
                  key={t.name}
                  onClick={() => selectTheme(idx)}
                  className={`w-3 h-3 rounded-full border transition-all duration-300 ${t.colorClass} ${
                    activeThemeIndex === idx
                      ? 'border-white scale-125 shadow-[0_0_8px_rgba(255,255,255,0.2)]'
                      : 'border-zinc-800 opacity-50 hover:opacity-100 hover:scale-110'
                  }`}
                  title={`Theme: ${t.name}`}
                  aria-label={`Switch to ${t.name} color theme`}
                />
              ))}
            </div>

            {/* Resume CTA */}
            <a
              href="/Bharath CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium text-zinc-300 border border-zinc-800 hover:border-accent-1/40 hover:text-accent-1 transition-all duration-300"
            >
              <FileText size={14} />
              Resume
            </a>
          </div>

          {/* Mobile Toggle & Theme control */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Theme indicator/button for mobile */}
            <button
              onClick={() => selectTheme((activeThemeIndex + 1) % themes.length)}
              className="p-2 text-zinc-400 hover:text-zinc-50 transition-colors"
              title="Next color theme"
              aria-label="Cycle to next color theme"
            >
              <Palette size={18} className="text-accent-1 transition-colors duration-500" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-10 p-2 text-zinc-400 hover:text-zinc-50 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 right-0 glass-nav border-b border-zinc-800/60 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-zinc-50 bg-surface-300'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
              <a
                href="/Bharath CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 mt-3 px-4 py-2.5 rounded-xl text-sm font-medium text-accent-1 border border-accent-1/20 hover:bg-accent-1/5 transition-all"
              >
                <FileText size={14} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
