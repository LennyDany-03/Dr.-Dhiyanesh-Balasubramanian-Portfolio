'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#publications', label: 'Publications' },
  { href: '#awards', label: 'Awards' },
  { href: '#activities', label: 'Activities' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isTransparent = !mounted || !isScrolled;

  // Striking white pill on dark background or transparent text
  const navbarClass = mounted 
    ? `w-[95%] md:w-[85%] max-w-5xl transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl shadow-white/5 border border-white/20' : 'bg-transparent border-transparent'} py-3 px-6 rounded-full`
    : 'w-[95%] md:w-[85%] max-w-5xl bg-transparent py-3 px-6 rounded-full border-transparent'

  return (
    <>
      <header className={`fixed left-0 right-0 w-full z-50 transition-all duration-300 flex justify-center ${mounted && isScrolled ? 'top-4' : 'top-6 md:top-8'}`}>
        <div className={`flex items-center justify-between ${navbarClass}`}>
          {/* Logo */}
          <a href="#" className={`font-display text-xl font-bold tracking-tight ${isTransparent ? 'text-white' : 'text-[#050B14]'} flex items-center gap-2 group shrink-0 transition-colors duration-300`}>
            <span className={`w-8 h-8 rounded-full ${isTransparent ? 'bg-white text-[#050B14]' : 'bg-[#050B14] text-white'} flex items-center justify-center text-sm font-black shadow-lg group-hover:scale-105 transition-all duration-300`}>
              DB
            </span>
            <span className={mounted && isScrolled ? "hidden sm:block" : "block"}>
              Dr. Dhiyanesh
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-bold ${isTransparent ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-[#050B14] hover:bg-slate-100'} px-4 py-2 rounded-full transition-all font-body`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`md:hidden ${isTransparent ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-[#050B14] hover:bg-slate-100'} p-2 rounded-full transition-colors`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className={`fixed inset-0 z-40 ${isTransparent ? 'bg-[#050B14]/95' : 'bg-white/95'} flex flex-col items-center justify-center pt-20`}
          >
            <div className="flex flex-col items-center gap-6 w-full px-6">
              {navLinks.map((l, i) => (
                <motion.a
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-3xl font-display font-medium ${isTransparent ? 'text-white border-white/10 hover:text-blue-300' : 'text-[#050B14] border-slate-200 hover:text-blue-600'} transition-colors py-4 w-full text-center border-b active:bg-white/5`}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
