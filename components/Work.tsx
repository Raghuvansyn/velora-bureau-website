'use client'

const workData = [
  { numeral: 'I', label: 'Coming soon', tag: 'Case study · UGC + Ads' },
  { numeral: 'II', label: 'Coming soon', tag: 'Case study · Branding' },
  { numeral: 'III', label: 'Coming soon', tag: 'Case study · Experiential' },
  { numeral: 'IV', label: 'Coming soon', tag: 'Case study · Influencer' },
]

export default function Work() {
  return (
    <section id="work" className="w-full py-20 px-8 md:px-12" style={{ backgroundColor: '#080808' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div
            className="font-mono text-xs mb-6"
            style={{ letterSpacing: '0.35em', color: '#C9A96E' }}
          >
            Selected work
          </div>

          <h2
            className="font-light"
            style={{ fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1.2, color: '#F0EDE8' }}
          >
            Brands we&apos;ve moved.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workData.map((item) => (
            <div
              key={item.numeral}
              className="relative p-10 min-h-80 flex flex-col justify-between transition-all duration-300 cursor-pointer group"
              style={{
                backgroundColor: '#0C0C0C',
                border: '1px solid #1E1E1E',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C9A96E'
                e.currentTarget.style.backgroundColor = '#0F0F0F'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#1E1E1E'
                e.currentTarget.style.backgroundColor = '#0C0C0C'
              }}
            >
              <div className="font-mono text-xs" style={{ color: '#5A5A5A' }}>
                {item.numeral}
              </div>

              <div
                className="text-center font-light transition-colors duration-300"
                style={{ fontSize: 'clamp(22px, 3vw, 36px)', color: '#F0EDE8' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#C9A96E')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#F0EDE8')}
              >
                {item.label}
              </div>

              <div className="font-mono text-xs" style={{ color: '#5A5A5A' }}>
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
