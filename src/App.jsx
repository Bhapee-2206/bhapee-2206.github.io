import { useState, useCallback, useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const glowRef = useRef(null)

  const handleLoadComplete = useCallback(() => {
    setLoading(false)
  }, [])

  useEffect(() => {
    if (loading) return
    const updateGlow = (e) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`
        glowRef.current.style.top = `${e.clientY}px`
      }
    }
    window.addEventListener('mousemove', updateGlow)
    return () => window.removeEventListener('mousemove', updateGlow)
  }, [loading])

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {!loading && (
        <div className="page-enter relative min-h-screen overflow-x-hidden" style={{ background: '#050505' }}>
          {/* Mouse Glow Background Effect */}
          <div ref={glowRef} className="cursor-glow" style={{ position: 'fixed', left: '-999px', top: '-999px' }} />
          
          {/* Noise overlay */}
          <div className="noise-overlay" />

          <Navbar />
          <main className="relative z-10 overflow-x-hidden">
            <Hero />
            <div className="divider" />
            <About />
            <div className="divider" />
            <Skills />
            <div className="divider" />
            <Projects />
            <div className="divider" />
            <Experience />
            <div className="divider" />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}

