'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin, CheckCircle2, Award } from 'lucide-react'

const profileDetails = [
  { label: 'Designation', value: 'Assistant Professor', icon: <Briefcase className="w-5 h-5" /> },
  { label: 'Department', value: 'CSE', icon: <GraduationCap className="w-5 h-5" /> },
  { label: 'Institution', value: 'HCET, Coimbatore', icon: <MapPin className="w-5 h-5" /> },
  { label: 'Qualification', value: 'M.Tech, Ph.D', icon: <Award className="w-5 h-5" /> },
]

const certifications = [
  {
    org: 'Oracle Academy',
    title: 'Professional Development in Database Programming with PL/SQL',
    badge: 'OA',
  },
  {
    org: 'EMC Education Services',
    title: 'EMC Academic Associate — Data Science and Big Data Analytics',
    badge: 'EMC',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative flex justify-center overflow-x-hidden bg-white">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-black/[0.02] rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: -30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="flex flex-col items-center md:items-start mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black text-white text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            About Me
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-black">
            Academic Journey
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          
          {/* Main Biography */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="bg-slate-50 p-8 rounded-2xl border border-black/10 relative overflow-hidden group hover:border-black/30 hover:shadow-xl shadow-black/5 transition-all duration-300">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-black" />
              <h3 className="text-xl font-display font-bold text-black mb-6 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-black" />
                Biography
              </h3>
              <div className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base font-medium">
                <p>
                  Dr. B. Dhiyanesh brings over <span className="text-black font-black">11.4 years of rich teaching experience</span> across various reputed institutions, consistently receiving appreciation from management for his academic excellence and dedication.
                </p>
                <p>
                  He completed his <span className="text-black font-black">Ph.D in Cloud Computing (2017)</span> from Anna University, M.Tech in CSE from PRIST University, and B.Tech in IT from SSM College of Engineering, Namakkal — where he also won the <span className="text-black font-black">National Award for Best B.Tech Project</span>.
                </p>
                <p>
                  He has produced excellent academic results in Anna University examinations, guided numerous research and application-oriented projects, and actively conducts workshops, seminars, and conferences on emerging trends in Computer Science and Engineering.
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-lg font-display font-bold text-black mb-6 flex items-center gap-3">
                <Award className="w-5 h-5 text-black" />
                Key Certifications
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {certifications.map((c, i) => (
                  <motion.div
                    key={c.org}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="bg-slate-50 p-5 rounded-xl border border-black/10 relative overflow-hidden group hover:border-black hover:bg-black transition-all shadow-sm"
                  >
                    <div className="flex items-start gap-4 z-10 relative">
                      <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center font-bold text-sm shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                        {c.badge}
                      </div>
                      <div>
                        <h4 className="text-black font-bold text-sm mb-1 group-hover:text-white transition-colors">{c.org}</h4>
                        <p className="text-xs text-slate-600 leading-snug group-hover:text-slate-300 transition-colors">{c.title}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar Info */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.2, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Quick Details Card */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-black/10">
              <h3 className="text-xs font-black tracking-widest uppercase text-slate-500 mb-6">
                Profile Details
              </h3>
              <div className="flex flex-col gap-4">
                {profileDetails.map((detail) => (
                  <div key={detail.label} className="flex items-center gap-4 bg-white p-3 rounded-xl border border-black/5 hover:border-black hover:shadow-md shadow-black/5 transition-all group">
                    <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center text-white">
                      {detail.icon}
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5 font-bold">{detail.label}</div>
                      <div className="text-sm font-black text-black">{detail.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-black/10 relative overflow-hidden group hover:border-black transition-colors shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full blur-[40px] group-hover:bg-black/10 transition-colors pointer-events-none" />
              <h3 className="text-xs font-black tracking-widest uppercase text-slate-500 mb-2">Location</h3>
              <p className="text-sm text-slate-800 leading-relaxed font-bold relative z-10">
                Othakkalmandapam (Post),<br/>
                Pollachi Main Road,<br/>
                Coimbatore.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}