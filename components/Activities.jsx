'use client'

import { motion } from 'framer-motion'
import { Presentation, Users, Mic, ChevronRight } from 'lucide-react'

const activities = [
  {
    category: 'Guest Lectures',
    icon: <Mic className="w-6 h-6" />,
    items: [
      { text: 'Delivered guest lectures on Cloud Computing at various engineering colleges.', year: 'Recent' },
      { text: 'Keynote speaker on "Biometrics and Network Security" in national seminars.', year: 'Periodic' }
    ]
  },
  {
    category: 'Workshops Organized',
    icon: <Users className="w-6 h-6" />,
    items: [
      { text: 'Conducted hands-on workshops on Emerging Trends in CSE.', year: 'Annual' },
      { text: 'Organized national-level technical symposiums for students.', year: 'Annual' }
    ]
  },
  {
    category: 'Conferences',
    icon: <Presentation className="w-6 h-6" />,
    items: [
      { text: 'Actively organizes seminars and conferences on Data Science & Analytics.', year: 'Ongoing' },
      { text: 'Chaired technical sessions in International Conferences.', year: 'Periodic' }
    ]
  }
]

export default function Activities() {
  return (
    <section id="activities" className="py-24 px-6 md:px-12 relative flex justify-center overflow-hidden bg-[#050B14]">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="mb-16 flex flex-col items-center md:items-start"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
            Engagement
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Professional Activities
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {activities.map((act, idx) => (
            <motion.div
              key={act.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-[#0A1120] border border-white/10 p-8 rounded-2xl relative group overflow-hidden hover:border-white/30 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Top Bar */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-white opacity-20 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 border border-white/20 group-hover:scale-110 group-hover:bg-white group-hover:text-[#050B14] transition-all duration-300">
                {act.icon}
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                {act.category}
              </h3>
              
              <div className="space-y-5">
                {act.items.map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <ChevronRight className="w-5 h-5 text-white/50 mt-0.5 shrink-0 group-hover:text-white transition-colors" />
                    <div>
                      <p className="text-sm text-slate-300 font-light leading-relaxed mb-1.5">{item.text}</p>
                      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{item.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}