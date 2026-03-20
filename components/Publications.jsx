'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Code, ExternalLink, Calendar } from 'lucide-react'

const categories = ['All', 'Journals', 'Conferences', 'Patents']

const publications = [
  {
    title: 'A Novel Approach to Secure Cloud Storage using Deep Learning Biometrics',
    type: 'Journals',
    publisher: 'IEEE Transactions on Cloud Computing',
    year: '2023',
    link: '#',
  },
  {
    title: 'Efficient Big Data Analytics Framework for Healthcare Systems',
    type: 'Conferences',
    publisher: 'International Conference on Data Science',
    year: '2022',
    link: '#',
  },
  {
    title: 'Intrusion Detection System in IoT Networks employing Machine Learning',
    type: 'Journals',
    publisher: 'Journal of Network Security',
    year: '2021',
    link: '#',
  },
  {
    title: 'System and Method for Advanced Biometric Authentication over Cloud',
    type: 'Patents',
    publisher: 'Indian Patent Office',
    year: '2020',
    link: '#',
    status: 'Published'
  },
]

export default function Publications() {
  const [activeTab, setActiveTab] = useState('All')

  const filtered = publications.filter(p => activeTab === 'All' || p.type === activeTab)

  return (
    <section id="publications" className="py-24 px-6 md:px-12 relative flex justify-center bg-[#0A1120] border-y border-white/5">
      <div className="max-w-6xl w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
            Research
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Publications &amp; Patents
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
            A selection of 13+ journal publications, 30+ conference papers, and 5 published patents focusing on cloud security and biometrics.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 bg-[#050B14] p-2 rounded-full border border-white/10 max-w-fit mx-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 relative z-10 ${
                activeTab === cat ? 'text-[#050B14]' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {activeTab === cat && (
                <motion.div
                  layoutId="pub-active-tab"
                  className="absolute inset-0 bg-white rounded-full -z-10"
                  initial={false}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((pub) => (
              <motion.div
                key={pub.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-[#050B14] p-6 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0A1120] border border-white/10 flex items-center justify-center shrink-0 text-white group-hover:bg-white group-hover:text-[#050B14] transition-colors">
                      {pub.type === 'Patents' ? <Code className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/10 text-slate-300 border border-white/20">
                          {pub.type}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-slate-500 font-bold">
                          <Calendar className="w-3 h-3" />
                          {pub.year}
                        </div>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-2 leading-tight">
                        {pub.title}
                      </h3>
                      <p className="text-sm text-slate-400 font-light">
                        {pub.publisher} {pub.status && <span className="ml-2 text-xs italic text-slate-500">[{pub.status}]</span>}
                      </p>
                    </div>
                  </div>
                  <a
                    href={pub.link}
                    className="shrink-0 w-10 h-10 rounded-full bg-[#0A1120] border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-[#050B14] hover:border-white transition-all ml-16 md:ml-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}