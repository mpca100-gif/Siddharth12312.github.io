import { ArrowRight, ArrowUp } from 'lucide-react';
import { DisciplineId, PROFILE } from '../data/portfolioData';
import { formatLocalTime } from './HeaderBar';

interface FooterProps {
  onOpenHire: () => void;
  onSeeWork: () => void;
  onOpenDiscipline: (id: DisciplineId) => void;
  onNavigateHomeSection: (sectionId?: string) => void;
  onOpenAbilityCard: () => void;
}

export function Footer({
  onOpenHire,
  onSeeWork,
  onOpenDiscipline,
  onNavigateHomeSection,
  onOpenAbilityCard,
}: FooterProps) {
  const { timeStr } = formatLocalTime(new Date());

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="status-dot-row" style={{ color: '#A69999', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          <span className="status-dot" />
          <span>Available for engineering &amp; AI roles</span>
        </div>

        <h2 className="footer-headline">
          Need something built?
          <span>Let&apos;s make it happen.</span>
        </h2>

        <p className="footer-sub">
          Full-stack web applications, RAG &amp; LangChain pipelines, scalable APIs, and product engineering — built end to end with clean architecture.
        </p>

        <div className="hero-cta-row">
          <button type="button" className="footer-btn-light" onClick={onOpenHire}>
            <span>Get in touch</span>
            <span className="circle">
              <ArrowRight size={15} />
            </span>
          </button>
          <button type="button" className="footer-btn-ghost" onClick={onSeeWork}>
            See my work
          </button>
        </div>

        <div className="footer-directory">
          <div>
            <div className="footer-col-label">Work</div>
            <div className="footer-links-2col">
              <button type="button" className="footer-link" onClick={() => onOpenDiscipline('full-stack')}>
                Full-Stack Web
              </button>
              <button type="button" className="footer-link" onClick={() => onOpenDiscipline('ai-genai')}>
                AI &amp; GenAI
              </button>
              <button type="button" className="footer-link" onClick={() => onOpenDiscipline('python-data')}>
              Python &amp; Data Analytics
            </button>
            <button type="button" className="footer-link" onClick={() => onOpenDiscipline('cloud-backend')}>
                Cloud &amp; Backend
              </button>
              <button type="button" className="footer-link" onClick={() => onOpenDiscipline('dsa-leadership')}>
                DSA &amp; Leadership
              </button>
              <button type="button" className="footer-link" onClick={() => onNavigateHomeSection('skills')}>
                Technical Arsenal
              </button>
            </div>
          </div>

          <div>
            <div className="footer-col-label">Navigate</div>
            <div className="footer-links-1col">
              <button type="button" className="footer-link" onClick={() => onNavigateHomeSection()}>
                Home
              </button>
              <button type="button" className="footer-link" onClick={() => onNavigateHomeSection('my-story')}>
                My story
              </button>
              <button type="button" className="footer-link" onClick={onOpenAbilityCard}>
                Ability card
              </button>
              <button type="button" className="footer-link" onClick={onOpenHire}>
                Contact
              </button>
            </div>
          </div>

          <div>
            <div className="footer-col-label">Connect</div>
            <div className="footer-links-1col">
              <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="footer-link">
                GitHub (mpca100-gif)
              </a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="footer-link">
                LinkedIn (siddharthsengar-iit)
              </a>
              <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer" className="footer-link">
                LeetCode (450+ Solved)
              </a>
              <span className="tnum" style={{ color: '#857878', fontSize: '0.88rem' }}>
                Local time {timeStr}
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {PROFILE.fullName}. Inspired by editorial craft, engineered in React &amp; TypeScript.</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              background: 'none',
              border: 'none',
              color: '#D7D0CB',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.84rem',
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
