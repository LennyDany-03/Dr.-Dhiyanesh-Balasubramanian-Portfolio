'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const tags = [
  'Cloud Computing',
  'Network Security',
  'Cyber Security',
  'Biometrics',
  'Data Science',
  'Big Data Analytics',
]

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center pt-24 pb-12 px-6 md:px-12 overflow-hidden bg-transparent">
      
      <div className="max-w-6xl w-full mx-auto z-10 grid lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-8 items-center flex-1 mt-12">
        
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/20 text-xs font-bold text-white mb-8 shadow-2xl"
          >
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            Assistant Professor @ HCET, Coimbatore
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.4 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight"
          >
            Dr. Dhiyanesh <br/>
            <span className="text-white">Balasubramanian</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed font-light"
          >
            M.Tech, Ph.D (Anna University). Passionate educator and researcher specializing in securing the cloud and advancing biometric systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10 max-w-lg"
          >
            {tags.map((tag) => (
              <span key={tag} className="px-4 py-1.5 rounded-md bg-white/5 border border-white/10 text-white shadow-sm text-xs font-semibold hover:bg-white hover:text-[#050B14] transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right Content - Modern Photo Arch */}
        <div className="relative flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="relative z-10 w-full flex justify-center"
          >
            {/* Contrasting Offset Background Shape - Pure White */}
            <div className="absolute top-4 left-1/2 -ml-[110px] md:-ml-[140px] lg:-ml-[170px] w-64 h-80 md:w-80 md:h-[400px] lg:w-96 lg:h-[480px] rounded-t-full rounded-b-3xl bg-white rotate-6" />
            
            {/* Image Arch Container */}
            <div className="relative w-64 h-80 md:w-80 md:h-[400px] lg:w-96 lg:h-[480px] rounded-t-full rounded-b-3xl overflow-hidden p-[2px] bg-[#050B14] shadow-2xl z-10 -rotate-2 hover:rotate-0 transition-transform duration-500 group">
              <div className="w-full h-full rounded-t-full rounded-b-[20px] overflow-hidden relative border border-slate-800">
                <div className="absolute inset-0 bg-[#050B14]/30 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                <Image
                  src="/photo.png"
                  alt="Dr. Dhiyanesh Balasubramanian"
                  fill
                  className="object-cover object-top grayscale contrast-125 brightness-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700"
                  priority
                />
              </div>
            </div>
            
            {/* Best Teacher Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-6 -left-4 md:bottom-16 md:-left-12 bg-[#050B14] px-6 py-4 rounded-3xl flex items-center gap-4 shadow-2xl border border-white/10 z-20 hover:scale-105 transition-transform"
            >
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <span className="text-2xl text-[#050B14]">🏆</span>
              </div>
              <div className="flex flex-col gap-0 text-left">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Award</span>
                <span className="text-sm font-black text-white whitespace-nowrap">Best Teacher</span>
              </div>
            </motion.div>

            {/* Teaching Award Badge */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-12 -right-4 md:top-24 md:-right-16 bg-[#050B14] px-6 py-4 rounded-3xl flex items-center gap-4 shadow-2xl border border-white/10 z-20 hidden sm:flex hover:scale-105 transition-transform"
            >
              <div className="flex flex-col gap-0 text-right">
                <span className="text-sm font-black text-white">Dedicated Faculty</span>
                <span className="text-[10px] text-slate-400 font-medium">Assumption Univ.</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                <span className="text-2xl text-[#050B14]">🎖️</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Visual Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-16 flex flex-col items-center gap-3 relative z-20"
      >
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white">Scroll to Explore</span>
        <motion.a
          href="#about"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center p-1 hover:border-white transition-colors"
        >
          <div className="w-1 h-2 bg-white rounded-full" />
        </motion.a>
      </motion.div>
      
    </section>
  )
}