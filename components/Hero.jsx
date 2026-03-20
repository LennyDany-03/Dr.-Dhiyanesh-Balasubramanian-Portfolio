'use client'

import Image from 'next/image'

const tags = [
  'Cloud Computing',
  'Network Security',
  'Cyber Security',
  'Biometrics',
  'Data Science',
  'Big Data Analytics',
]

const stats = [
  { value: '11.4', unit: 'yrs', label: 'Teaching Experience' },
  { value: '13', unit: '', label: 'Journal Publications' },
  { value: '30+', unit: '', label: 'Conference Papers' },
  { value: '5', unit: '', label: 'Patents Published' },
]

export default function Hero() {
  return (
    <section className="bg-white border-b border-gray-200">

      {/* Top bar */}
      <div className="bg-[#1B3A5C] px-6 md:px-12 py-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
        <span className="text-white/95 text-xs font-medium tracking-wide">
          Dept. of Computer Science &amp; Engineering
        </span>
        <span className="text-white/60 text-xs font-light">
          Hindusthan College of Engineering and Technology, Coimbatore
        </span>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-start gap-10">

        {/* Photo */}
        <div className="relative flex-shrink-0 fade-up delay-1">
          <Image
            src="/photo.png"
            alt="Dr. Dhiyanesh Balasubramanian"
            width={180}
            height={180}
            className="w-44 h-44 rounded-2xl object-cover object-top border-2 border-gray-200 shadow-sm"
            priority
          />
          {/* Gold badge below photo */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-50 border border-amber-300 text-amber-700 text-[11px] font-medium px-3 py-1 rounded-full whitespace-nowrap flex items-center gap-1 shadow-sm">
            🏆 Best Teacher 2020
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 pt-1">
          <p className="fade-up delay-1 text-[11px] font-medium tracking-[0.12em] uppercase text-[#2E5F8A] mb-2">
            Assistant Professor
          </p>

          <h1 className="fade-up delay-2 font-display text-4xl md:text-5xl font-semibold text-[#1A1917] leading-tight mb-2">
            Dr. Dhiyanesh<br />Balasubramanian
          </h1>

          <p className="fade-up delay-3 text-sm text-gray-500 mb-5">
            M.Tech &nbsp;·&nbsp; Ph.D — Anna University (2017)
          </p>

          {/* Research tags */}
          <div className="fade-up delay-4 flex flex-wrap gap-2 mb-6">
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1.5 rounded-full bg-[#EAF0F7] text-[#1B3A5C] font-medium border border-[#C8D9EC]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Award strip */}
          <div className="fade-up delay-5 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium px-4 py-2 rounded-lg">
            🎖️&nbsp;
            <span>
              <strong>Dedicated Teaching Faculty Award</strong> — Assumption University of Thailand
            </span>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="fade-up delay-5 border-t border-gray-100 bg-[#F7F6F2]">
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <span className="font-display text-3xl font-semibold text-[#1B3A5C]">
                {s.value}
                {s.unit && (
                  <span className="text-base font-normal text-gray-400 ml-1">{s.unit}</span>
                )}
              </span>
              <span className="text-xs text-gray-500 mt-1">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}