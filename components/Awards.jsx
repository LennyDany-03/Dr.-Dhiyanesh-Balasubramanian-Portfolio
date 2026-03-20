'use client'

import { motion } from 'framer-motion'
import { Trophy, Star, Award, Medal } from 'lucide-react'

const awards = [
  {
    icon: <Trophy className="w-7 h-7" />,
    title: 'Dedicated Teaching Faculty Award',
    issuer: 'Assumption University of Thailand',
    year: 'Recent',
    description: 'International recognition received for exceptional dedication and excellence in academic teaching, presented by Assumption University of Thailand.',
    highlight: true,
  },
  {
    icon: <Star className="w-7 h-7" />,
    title: 'Academic Excellence Award',
    issuer: 'Best Teacher Award · Institution',
    year: '2020',
    description: 'Awarded in 2020 in recognition of outstanding teaching performance, excellent academic results, and contributions to student development.',
    highlight: false,
  },
  {
    icon: <Medal className="w-7 h-7" />,
    title: 'National Award Project',
    issuer: 'SSM College of Engineering · Anna University',
    year: 'B.Tech',
    description: 'Won the National Award for the Best B.Tech Project during undergraduate studies in Information Technology, recognized at the national level.',
    highlight: false,
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: 'Appreciation Certificates',
    issuer: 'Multiple Reputed Institutions',
    year: 'Ongoing',
    description: 'Received multiple appreciation certificates from institutional management for producing excellent Anna University results and organizing student activities.',
    highlight: false,
  },
]

export default function Awards() {
  return (
    <section id="awards" className="py-24 px-6 md:px-12 relative flex justify-center bg-slate-50 border-y border-black/10">
      <div className="max-w-6xl w-full mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="mb-16 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-widest mb-4 shadow-xl">
            Recognition
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-black">
            Awards &amp; Honors
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {awards.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-white relative rounded-3xl p-8 flex flex-col gap-6 overflow-hidden group transition-all duration-300 hover:-translate-y-2 shadow-sm ${
                a.highlight ? 'border-2 border-black ring-4 ring-black/5 hover:shadow-2xl shadow-black/10' : 'border border-black/10 hover:border-black hover:shadow-xl'
              }`}
            >
              {a.highlight && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full blur-[40px] pointer-events-none" />
              )}
              
              {/* Top row */}
              <div className="flex items-start justify-between gap-4 z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-black shadow-md ${a.highlight ? 'bg-black text-white' : 'bg-white text-black group-hover:bg-black group-hover:text-white transition-colors'}`}>
                  {a.icon}
                </div>
                {a.year && (
                  <span className={`text-xs font-black px-3 py-1.5 rounded-full shadow-sm border ${a.highlight ? 'bg-black text-white border-black' : 'bg-slate-100 text-black border-slate-200'}`}>
                    {a.year}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="z-10 mt-2">
                <h3 className="font-display text-2xl font-black text-black leading-snug mb-2 group-hover:underline decoration-2 underline-offset-4">
                  {a.title}
                </h3>
                <p className="text-xs font-black text-slate-500 mb-4 tracking-widest uppercase">{a.issuer}</p>
                <p className="text-[15px] text-slate-700 leading-relaxed font-medium">{a.description}</p>
              </div>

              {/* Highlight star */}
              {a.highlight && (
                <div className="absolute top-8 right-8 opacity-5 group-hover:opacity-10 group-hover:rotate-12 transition-all duration-500">
                  <Star className="w-16 h-16 text-black fill-black" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom summary strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 bg-white border border-black/10 rounded-3xl px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden group hover:border-black transition-colors shadow-lg shadow-black/5"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-black opacity-10 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <p className="text-black font-display font-black text-2xl mb-1 mt-1">4 Major Recognitions</p>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">
              Across National &amp; International platforms
            </p>
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-black/10 text-black shadow-sm group-hover:border-black transition-colors">
              <Trophy className="w-6 h-6" />
            </div>
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-black/10 text-black shadow-sm group-hover:border-black transition-colors">
              <Award className="w-6 h-6" />
            </div>
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-black/10 text-black shadow-sm group-hover:border-black transition-colors">
              <Medal className="w-6 h-6" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}