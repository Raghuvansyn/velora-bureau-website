'use client'

export default function Marquee() {
  const marqueeText = 'UGC · Ads Content · Content Production · Web Design · Branding · Influencer Marketing · Experiential ·'

  return (
    <section className="w-full overflow-hidden py-6" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #E8E5DF', borderBottom: '1px solid #E8E5DF' }}>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .marquee-container {
          display: flex;
          width: 100%;
          overflow: hidden;
        }
        .marquee-text {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.15em;
          color: #666666;
          white-space: nowrap;
          animation: marquee 30s linear infinite;
          padding: 0 40px;
        }
        .marquee-container:hover .marquee-text {
          color: #C8A45C;
        }
        .marquee-text:first-child {
          flex-shrink: 0;
        }
      `}</style>
      <div className="marquee-container">
        <div className="marquee-text">
          {marqueeText}
        </div>
        <div className="marquee-text" aria-hidden="true">
          {marqueeText}
        </div>
      </div>
    </section>
  )
}
