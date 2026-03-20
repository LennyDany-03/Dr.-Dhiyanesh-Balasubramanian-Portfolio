import Hero from '@/components/Hero'
import About from '@/components/About'
import Publications from '@/components/Publications'
import Awards from '@/components/Awards'
import Activities from '@/components/Activities'
import Contact from '@/components/Contact'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[#050B14]">
      {/* Background ambient gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-white/5 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full overflow-x-clip">
        <Navbar />

        {/* Portfolio Sections */}
        <Hero />
        <About />
        <Publications />
        <Awards />
        <Activities />
        <Contact />

        {/* Footer */}
        <footer className="relative border-t border-slate-800/80 bg-[#050B14] pt-16 pb-8 px-6 mt-12 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="font-display text-xl font-bold text-white mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center text-xs text-slate-900 shadow-md">DB</span>
                Dr. B. Dhiyanesh
              </span>
              <span className="text-sm text-slate-400 leading-relaxed">
                Assistant Professor · CSE<br/>
                Hindusthan College of Engineering and Technology
              </span>
            </div>
            
            <div className="text-sm text-slate-500 flex flex-col items-center md:items-end gap-3">
              <div className="flex gap-6">
                <a href="#about" className="text-slate-400 hover:text-white transition-colors">About</a>
                <a href="#publications" className="text-slate-400 hover:text-white transition-colors">Publications</a>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">Contact</a>
              </div>
              <p className="mt-2 text-slate-500">© {new Date().getFullYear()} · All rights reserved</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}