import Hero from '@/components/Hero'
import About from '@/components/About'
import Publications from '@/components/Publications'
import Awards from '@/components/Awards'
import Activities from '@/components/Activities'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#publications', label: 'Publications' },
  { href: '#awards', label: 'Awards' },
  { href: '#activities', label: 'Activities' },
]

export default function Home() {
  return (
    <main className="min-h-screen">

      {/* Sticky nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 md:px-12 h-12 flex items-center justify-between">
          <span className="text-xs font-medium text-[#1B3A5C] tracking-wide">
            Dr. B. Dhiyanesh
          </span>
          <div className="flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs font-medium text-gray-500 hover:text-[#1B3A5C] px-3 py-1.5 rounded-lg hover:bg-[#EAF0F7] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Sections */}
      <Hero />
      <About />
      <Publications />
      <Awards />
      <Activities />

      {/* Footer */}
      <footer className="bg-[#1B3A5C] text-white/60 text-xs text-center py-6 px-4">
        <p className="font-medium text-white/90 mb-1">Dr. B. Dhiyanesh Balasubramanian</p>
        <p>Assistant Professor · CSE · Hindusthan College of Engineering and Technology, Coimbatore</p>
        <p className="mt-2 text-white/40">© {new Date().getFullYear()} · All rights reserved</p>
      </footer>

    </main>
  )
}