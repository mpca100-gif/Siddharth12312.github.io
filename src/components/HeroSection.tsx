import { ArrowDown, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

interface HeroSectionProps {
  onOpenHire: () => void;
  onSeeWork: () => void;
  onOpenAbilityCard: () => void;
}

export function HeroSection({ onOpenHire, onSeeWork, onOpenAbilityCard }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.flipRoles.length);
    }, 2900);
    return () => window.clearInterval(id);
  }, []);

  const currentRole = PROFILE.flipRoles[roleIndex];

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="shell hero-grid">
        <div style={{ paddingBottom: '2.5rem' }}>
          <div className="status-dot-row">
            <span className="status-dot" />
            <span>{PROFILE.statusBadge}</span>
          </div>

          <h1 className="hero-headline">
            Hi, I&apos;m {PROFILE.firstName}.
            <span className="muted-line">I am a</span>
          </h1>

          <div className="notepad-wrap">
            <button
              type="button"
              onClick={() => setRoleIndex((prev) => (prev + 1) % PROFILE.flipRoles.length)}
              className="notepad-stack"
              style={{ textAlign: 'left', border: '1px solid var(--line)' }}
              aria-label={`Role card ${roleIndex + 1} of ${PROFILE.flipRoles.length}: ${currentRole}. Click to flip.`}
            >
              <div className="notepad-rings" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span key={idx} className="notepad-ring" />
                ))}
              </div>
              <div key={currentRole} className="notepad-role">
                {currentRole}
              </div>
              <div className="notepad-footer-row">
                <span className="notepad-hint">Click pad to flip role</span>
                <span className="notepad-counter tnum">
                  {String(roleIndex + 1).padStart(2, '0')} / {String(PROFILE.flipRoles.length).padStart(2, '0')}
                </span>
              </div>
            </button>
          </div>

          <div className="hero-cta-row">
            <button type="button" className="btn-primary" onClick={onOpenHire}>
              <span>Get in touch</span>
              <span className="btn-primary-circle">
                <ArrowRight size={15} />
              </span>
            </button>
            <button type="button" className="btn-secondary" onClick={onSeeWork}>
              See my work
            </button>
          </div>

          <div className="hero-quick-links">
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <ExternalLink size={12} />
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <ExternalLink size={12} />
            </a>
            <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer">
              <span>LeetCode · 450+ DSA</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <div className="hero-visual-col">
          <SpotlightCard className="hero-portrait-card" maxTilt={3.5}>
            <img
              src="portrait.jpg"
              alt="Siddharth Singh Sengar"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 14%',
                zIndex: 1,
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 2,
                background:
                  'linear-gradient(180deg, rgba(232,228,224,0) 0%, rgba(232,228,224,0) 62%, rgba(26,24,24,0.28) 100%)',
                pointerEvents: 'none',
              }}
            />

            <button
              type="button"
              className="hero-ability-pill"
              onClick={onOpenAbilityCard}
            >
              <Sparkles size={15} />
              <span>My ability card</span>
            </button>
          </SpotlightCard>
        </div>
      </div>

      <div className="hero-bottom-strip">
        <div className="shell hero-bottom-strip-inner">
          <span>{PROFILE.educationBadge}</span>
          <span>{PROFILE.locationLabel}</span>
          <a
            href="#doors"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <span>Scroll to explore</span>
            <ArrowDown size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
