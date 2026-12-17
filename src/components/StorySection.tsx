import { useEffect, useRef, useState } from 'react';
import { ACHIEVEMENTS, STORY_TIMELINE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function StorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const entryRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    for (const el of entryRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const current = STORY_TIMELINE[activeIndex] ?? STORY_TIMELINE[0];
  const progressPct = ((activeIndex + 1) / STORY_TIMELINE.length) * 100;
  const dialRotation = activeIndex * 28;

  return (
    <section id="my-story" className="story-section" aria-label="Experience and education timeline">
      <div className="shell">
        <div className="story-grid">
          <div className="story-sticky">
            {/* Concentric Rotary Dial Watermark */}
            <svg
              viewBox="0 0 320 320"
              className="story-dial-bg"
              style={{ transform: `rotate(${dialRotation}deg)` }}
              aria-hidden="true"
            >
              <circle cx="160" cy="160" r="145" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
              <circle cx="160" cy="160" r="112" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="160" cy="160" r="78" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 8" />
              <circle cx="160" cy="160" r="44" fill="none" stroke="currentColor" strokeWidth="1" />
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const x1 = 160 + Math.cos(angle) * 130;
                const y1 = 160 + Math.sin(angle) * 130;
                const x2 = 160 + Math.cos(angle) * 145;
                const y2 = 160 + Math.sin(angle) * 145;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                );
              })}
            </svg>

            <div className="story-kicker">My story</div>
            <h2 className="story-title">Let&apos;s go back in time.</h2>
            <div className="story-year tnum">{current.yearDisplay}</div>
            <div className="story-date-active">{current.dateRange}</div>

            <div className="story-progress-row">
              <span className="mono tnum" style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                {String(activeIndex + 1).padStart(2, '0')} / {String(STORY_TIMELINE.length).padStart(2, '0')}
              </span>
              <div className="story-progress-track">
                <div className="story-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <SpotlightCard
              maxTilt={3}
              style={{
                position: 'relative',
                marginTop: '2.5rem',
                padding: '1.15rem 1.3rem',
                borderRadius: '1.25rem',
                background: 'var(--panel-translucent)',
                border: '1px solid var(--line)',
                backdropFilter: 'blur(10px)',
                maxWidth: '24rem',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  color: 'var(--muted)',
                  textTransform: 'uppercase',
                  marginBottom: '0.55rem',
                }}
              >
                Highlights &amp; Recognition
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: '0.4rem',
                  fontSize: '0.84rem',
                  color: 'var(--ink)',
                  lineHeight: 1.45,
                }}
              >
                {ACHIEVEMENTS.slice(0, 4).map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          <div className="story-timeline-list">
            {STORY_TIMELINE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    entryRefs.current[idx] = el;
                  }}
                  data-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`story-entry ${isActive ? 'is-active' : 'is-muted'}`}
                >
                  <span className="story-entry-dot" />
                  <div className="story-entry-date">{item.dateRange}</div>
                  <h3 className="story-entry-role">{item.role}</h3>
                  <div className="story-entry-org">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </div>
                  <ul className="story-entry-bullets">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
