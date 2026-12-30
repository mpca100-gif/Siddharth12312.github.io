import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { DOORS, DisciplineId, PROFILE } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';
import { SpotlightCard } from './SpotlightCard';

interface DisciplineViewProps {
  disciplineId: DisciplineId;
  onSelectDoor: (id: DisciplineId) => void;
  onOpenHire: () => void;
}

export function DisciplineView({ disciplineId, onSelectDoor, onOpenHire }: DisciplineViewProps) {
  const discipline = DOORS.find((d) => d.id === disciplineId) ?? DOORS[0];

  return (
    <main className="subpage-wrap" key={discipline.id}>
      <div className="shell">
        <div className="mono" style={{ fontSize: '0.75rem', letterSpacing: '0.14em', color: 'var(--muted)' }}>
          {discipline.kicker} · {String(discipline.projects.length).padStart(2, '0')} SHOWCASES
        </div>
        <h1 className="subpage-title">{discipline.title}</h1>
        <p className="subpage-desc">{discipline.summary}</p>

        {/* Quick door switcher pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '2.75rem' }}>
          {DOORS.map((d) => {
            const active = d.id === discipline.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => onSelectDoor(d.id)}
                style={{
                  padding: '0.55rem 1.1rem',
                  borderRadius: '999px',
                  border: `1px solid ${active ? 'var(--ink)' : 'var(--line)'}`,
                  background: active ? 'var(--ink)' : 'var(--panel)',
                  color: active ? 'var(--bg)' : 'var(--ink)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  transition: 'all 0.2s ease',
                }}
              >
                {d.title}
              </button>
            );
          })}
        </div>

        <div className="project-showcase-list">
          {discipline.projects.map((project, idx) => (
            <SpotlightCard
              as="article"
              key={project.id}
              className="project-showcase-card"
              maxTilt={1.6}
              enableReveal
              revealDelayMs={idx * 75}
            >
              {/* TOP: Full-width Interactive Stage */}
              <div className="project-stage">
                <ProjectMockup type={project.mockupType} />
              </div>

              {/* BOTTOM: Editorial Metadata & Stack */}
              <div className="project-body">
                <div className="project-header-row">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
                      <span className="mono tnum" style={{ fontSize: '0.74rem', color: 'var(--muted)', fontWeight: 600 }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span style={{ opacity: 0.35 }}>·</span>
                      <span className="project-tag">{project.tag}</span>
                    </div>
                    <h2 className="project-title">{project.title}</h2>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>

                  {project.metric && (
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.74rem',
                        padding: '0.4rem 0.9rem',
                        borderRadius: '999px',
                        background: 'var(--surface)',
                        border: '1px solid var(--line)',
                        fontWeight: 600,
                      }}
                    >
                      {project.metric}
                    </span>
                  )}
                </div>

                {(project.liveUrl || project.repoUrl) && (<div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', margin: '0.75rem 0' }}>{project.liveUrl && (<a href={project.liveUrl} target="_blank" rel="noreferrer" className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 600 }}>Live site <ExternalLink size={13} /></a>)}{project.repoUrl && (<a href={project.repoUrl} target="_blank" rel="noreferrer" className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', fontWeight: 600 }}>GitHub repo <ExternalLink size={13} /></a>)}</div>)}
          <div className="project-details-grid">
                  <div>
                    <p className="project-desc">{project.description}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: '3px', color: 'var(--ink)' }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.7rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        marginBottom: '0.7rem',
                      }}
                    >
                      Architecture &amp; Stack
                    </div>
                    <div className="project-stack-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="project-stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div
          style={{
            marginTop: '3.5rem',
            padding: '2rem',
            borderRadius: '1.75rem',
            background: 'var(--panel)',
            border: '1px solid var(--line)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 700 }}>
              Want to inspect the code or collaborate?
            </h3>
            <p style={{ margin: '0.35rem 0 0', color: 'var(--muted)', fontSize: '0.95rem' }}>
              Explore repositories on GitHub or reach out directly to discuss engineering roles.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="btn-secondary">
              <span>GitHub</span>
              <ExternalLink size={14} />
            </a>
            <button type="button" className="btn-primary" onClick={onOpenHire}>
              <span>Get in touch</span>
              <span className="btn-primary-circle">
                <ArrowRight size={15} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
