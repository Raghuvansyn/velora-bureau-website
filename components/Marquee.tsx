'use client'

export default function Marquee() {
  const marqueeText = 'UGC · Ads Content · Content Production · Web Design · Branding · Influencer Marketing · Experiential ·'

  return (
    <section className="w-full bg-background border-t border-b border-border-color overflow-hidden">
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
          font-size: 11px;
          letter-spacing: 0.2em;
          color: var(--secondary-text, #5A5A5A);
          white-space: nowrap;
          animation: marquee 28s linear infinite;
          padding: 18px 40px;
        }
        .marquee-container:hover .marquee-text {
          color: var(--accent, #C9A96E);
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
