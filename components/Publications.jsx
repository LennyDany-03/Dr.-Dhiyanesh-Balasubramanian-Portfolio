'use client'

const infoCards = [
  { label: 'Designation', value: 'Assistant Professor' },
  { label: 'Department', value: 'Computer Science & Engineering' },
  { label: 'Institution', value: 'HCET, Coimbatore' },
  { label: 'Qualification', value: 'M.Tech, Ph.D' },
  { label: 'Ph.D Completed', value: '2017 — Anna University' },
  { label: 'Research Area', value: 'Cloud Computing · Security · Biometrics' },
]

const certifications = [
  {
    org: 'Oracle Academy',
    title: 'Professional Development in Database Programming with PL/SQL',
    badge: 'OA',
    color: 'bg-red-50 text-red-700 border-red-200',
    dot: 'bg-red-400',
  },
  {
    org: 'EMC Education Services',
    title: 'EMC Academic Associate — Data Science and Big Data Analytics',
    badge: 'EMC',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-400',
  },
]

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 md:px-12 py-14">

      {/* Section heading */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="font-display text-3xl font-semibold text-[#1A1917]">About</h2>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Left — Bio */}
        <div className="fade-up delay-1">
          <h3 className="text-xs font-medium tracking-widest uppercase text-[#2E5F8A] mb-4">
            Biography
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Dr. B. Dhiyanesh brings over <strong className="text-gray-800">11.4 years of rich teaching experience</strong> across various reputed institutions, consistently receiving appreciation from management for his academic excellence and dedication.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            He completed his <strong className="text-gray-800">Ph.D in Cloud Computing (2017)</strong> from Anna University, M.Tech in CSE from PRIST University, and B.Tech in IT from SSM College of Engineering, Namakkal — where he also won the <strong className="text-gray-800">National Award for Best B.Tech Project</strong>.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            He has produced excellent academic results in Anna University examinations, guided numerous research and application-oriented projects, and actively conducts workshops, seminars, and conferences on emerging trends in Computer Science and Engineering. He also delivers guest lectures at various institutions.
          </p>

          {/* Certifications */}
          <div className="mt-8">
            <h3 className="text-xs font-medium tracking-widest uppercase text-[#2E5F8A] mb-4">
              Certifications
            </h3>
            <div className="flex flex-col gap-3">
              {certifications.map((c) => (
                <div
                  key={c.org}
                  className={`flex items-start gap-3 border rounded-xl px-4 py-3 ${c.color}`}
                >
                  <span className="text-xs font-bold mt-0.5 flex-shrink-0">{c.badge}</span>
                  <div>
                    <p className="text-xs font-semibold">{c.org}</p>
                    <p className="text-xs font-normal opacity-80 mt-0.5 leading-relaxed">{c.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Info cards */}
        <div className="fade-up delay-2">
          <h3 className="text-xs font-medium tracking-widest uppercase text-[#2E5F8A] mb-4">
            Profile Details
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {infoCards.map((c) => (
              <div
                key={c.label}
                className="flex items-start justify-between gap-4 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100"
              >
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wide flex-shrink-0 mt-0.5">
                  {c.label}
                </span>
                <span className="text-sm text-gray-800 font-medium text-right">{c.value}</span>
              </div>
            ))}
          </div>

          {/* Address */}
          <div className="mt-4 px-4 py-3 bg-[#EAF0F7] border border-[#C8D9EC] rounded-xl">
            <p className="text-xs font-medium text-[#1B3A5C] uppercase tracking-wide mb-1">Address</p>
            <p className="text-xs text-[#2E5F8A] leading-relaxed">
              Othakkalmandapam (Post), Pollachi Main Road,<br />Coimbatore
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}