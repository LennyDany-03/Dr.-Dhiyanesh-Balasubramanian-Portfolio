'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, GraduationCap, ArrowRight } from 'lucide-react'

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email',
    value: 'dhiyanesh@hcet.edu.in', 
    link: 'mailto:dhiyanesh@hcet.edu.in'
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Location',
    value: 'Hindusthan College, Coimbatore',
    link: '#'
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Google Scholar',
    value: 'View Publications',
    link: '#'
  }
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative flex justify-center bg-white border-t border-black/10">
      <div className="max-w-5xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black text-white text-xs font-bold uppercase tracking-widest mb-4 shadow-lg shadow-black/10">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
            Contact
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-black mb-6">
            Get in Touch
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Interested in academic collaboration, guest lectures, or discussing research in Cloud Computing and Security? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {contactInfo.map((info, idx) => (
            <motion.a
              key={info.title}
              href={info.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl flex flex-col items-center text-center group relative overflow-hidden border border-black/10 hover:border-black hover:bg-black transition-all duration-300 hover:-translate-y-2 shadow-sm hover:shadow-2xl shadow-black/10"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border border-black/10 text-black flex items-center justify-center mb-6 shadow-md group-hover:scale-110 group-hover:bg-white group-hover:border-white transition-all duration-300">
                <div className="transition-colors duration-300">
                  {info.icon}
                </div>
              </div>
              <h3 className="text-black group-hover:text-white font-display text-lg font-black mb-2 transition-colors duration-300">{info.title}</h3>
              <p className="text-sm text-slate-500 group-hover:text-slate-300 font-medium mb-4 transition-colors duration-300">{info.value}</p>
              
              <div className="mt-auto flex items-center justify-center gap-1 text-xs font-black text-black group-hover:text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                Connect <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
