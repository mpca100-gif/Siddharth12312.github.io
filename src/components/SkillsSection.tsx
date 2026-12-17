import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

type FilterTab = 'All' | 'Web & Backend' | 'AI & Data' | 'Cloud & CS';

const FILTER_MAP: Record<FilterTab, string[]> = {
  All: SKILL_GROUPS.map((g) => g.category),
  'Web & Backend': ['Languages', 'Frontend', 'Backend & Auth', 'Testing & Integrations'],
  'AI & Data': ['AI & GenAI', 'Databases & Vector'],
  'Cloud & CS': ['Cloud & DevOps', 'CS Fundamentals'],
};

export function SkillsSection() {
  const [tab, setTab] = useState<FilterTab>('All');
  const visibleGroups = SKILL_GROUPS.filter((g) => FILTER_MAP[tab].includes(g.category));

  return (
    <section id="skills" className="skills-band" aria-label="Technical skills">
      <div className="shell">
        <div className="skills-band-header">
          <div>
            <div className="story-kicker">Technical arsenal</div>
            <h2
              style={{
                margin: '0.5rem 0 0',
                fontSize: 'clamp(1.85rem, 3.6vw, 2.9rem)',
                letterSpacing: '-0.035em',
                fontWeight: 800,
              }}
            >
              Tools I ship production systems with.
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {(['All', 'Web & Backend', 'AI & Data', 'Cloud & CS'] as FilterTab[]).map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    border: `1px solid ${active ? 'var(--ink)' : 'var(--line)'}`,
                    background: active ? 'var(--ink)' : 'transparent',
                    color: active ? 'var(--bg)' : 'var(--ink)',
                    fontSize: '0.84rem',
                    fontWeight: 500,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-grid" key={tab}>
          {visibleGroups.map((group, idx) => (
            <SpotlightCard
              key={group.category}
              className="skill-card"
              maxTilt={4.5}
              enableReveal
              revealDelayMs={idx * 45}
            >
              <h3 className="skill-card-title">{group.category}</h3>
              <div className="skill-pills">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
