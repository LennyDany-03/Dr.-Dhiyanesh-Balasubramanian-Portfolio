'use client'

const awards = [
  {
    icon: '🏆',
    title: 'Dedicated Teaching Faculty Award',
    issuer: 'Assumption University of Thailand',
    year: '',
    description:
      'International recognition received for exceptional dedication and excellence in academic teaching, presented by Assumption University of Thailand.',
    highlight: true,
    tagColor: 'bg-amber-50 text-amber-700 border-amber-300',
    tag: 'International',
  },
  {
    icon: '🎖️',
    title: 'Academic Excellence Award · Best Teacher Award',
    issuer: 'Institution Award',
    year: '2020',
    description:
      'Awarded in 2020 in recognition of outstanding teaching performance, excellent academic results, and contributions to student development.',
    highlight: false,
    tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
    tag: 'Best Teacher',
  },
  {
    icon: '🥇',
    title: 'National Award — Best B.Tech Project',
    issuer: 'SSM College of Engineering, Namakkal · Anna University',
    year: '',
    description:
      'Won the National Award for the Best B.Tech Project during undergraduate studies in Information Technology, recognized at the national level.',
    highlight: false,
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    tag: 'National',
  },
  {
    icon: '📜',
    title: 'Appreciation Certificates from Management',
    issuer: 'Multiple Reputed Institutions',
    year: '',
    description:
      'Received multiple appreciation certificates from institutional management for producing excellent Anna University results and organizing technical functions and student development activities.',
    highlight: false,
    tagColor: 'bg-gray-100 text-gray-600 border-gray-200',
    tag: 'Appreciation',
  },
]

export default function Awards() {
  return (
    <section id="awards" className="max-w-5xl mx-auto px-6 md:px-12 py-14">

      {/* Section heading */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="font-display text-3xl font-semibold text-[#1A1917]">
          Awards &amp; Recognition
        </h2>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Awards grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {awards.map((a, i) => (
          <div
            key={i}
            className={`relative rounded-2xl border p-6 flex flex-col gap-4 hover:shadow-md transition-shadow fade-up delay-${i + 1} ${
              a.highlight
                ? 'bg-amber-50 border-amber-200'
                : 'bg-white border-gray-200'
            }`}
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{a.icon}</span>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${a.tagColor}`}
                >
                  {a.tag}
                </span>
              </div>
              {a.year && (
                <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full flex-shrink-0">
                  {a.year}
                </span>
              )}
            </div>

            {/* Content */}
            <div>
              <h3 className="font-display text-lg font-semibold text-[#1A1917] leading-snug mb-1">
                {a.title}
              </h3>
              <p className="text-xs font-medium text-[#2E5F8A] mb-3">{a.issuer}</p>
              <p className="text-sm text-gray-500 leading-relaxed">{a.description}</p>
            </div>

            {/* Highlight ribbon */}
            {a.highlight && (
              <div className="absolute top-4 right-4">
                <span className="text-amber-400 text-lg">★</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom summary strip */}
      <div className="mt-8 bg-[#1B3A5C] rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 fade-up delay-5">
        <div>
          <p className="text-white font-semibold text-base">4 Awards &amp; Recognitions</p>
          <p className="text-white/60 text-xs mt-0.5">
            National · International · Institutional achievements
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏅</span>
          <span className="text-2xl">🌏</span>
          <span className="text-2xl">📚</span>
        </div>
      </div>

    </section>
  )
}