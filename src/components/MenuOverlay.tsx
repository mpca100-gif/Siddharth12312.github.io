import { ArrowRight, X } from 'lucide-react';
import { DisciplineId, PROFILE } from '../data/portfolioData';
import { formatLocalTime } from './HeaderBar';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigateHomeSection: (sectionId?: string) => void;
  onOpenDiscipline: (id: DisciplineId) => void;
  onOpenHire: () => void;
  onOpenAbilityCard: () => void;
}

export function MenuOverlay({
  open,
  onClose,
  onNavigateHomeSection,
  onOpenDiscipline,
  onOpenHire,
  onOpenAbilityCard,
}: MenuOverlayProps) {
  if (!open) return null;

  const { timeStr } = formatLocalTime(new Date());

  const navItems: Array<{ num: string; label: string; action: () => void }> = [
    { num: '01', label: 'Home', action: () => onNavigateHomeSection() },
    { num: '02', label: 'Full-Stack Web', action: () => onOpenDiscipline('full-stack') },
    { num: '03', label: 'AI & GenAI', action: () => onOpenDiscipline('ai-genai') },
    { num: '04', label: 'Python & Data Analytics', action: () => onOpenDiscipline('python-data') },
    { num: '05', label: 'Cloud & Backend', action: () => onOpenDiscipline('cloud-backend') },
    { num: '06', label: 'DSA & Leadership', action: () => onOpenDiscipline('dsa-leadership') },
    { num: '07', label: 'Tech Stack', action: () => onNavigateHomeSection('skills') },
    { num: '08', label: 'My Story', action: () => onNavigateHomeSection('my-story') },
    { num: '09', label: 'Ability Card', action: onOpenAbilityCard },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: '#171515',
        color: '#E8E4E0',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.5rem, 4vw, 3rem)',
        overflowY: 'auto',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>
          ✦ {PROFILE.firstName}
        </span>
        <button
          type="button"
          onClick={onClose}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.55rem 1.1rem',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: '#E8E4E0',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
          }}
        >
          <X size={14} />
          CLOSE
        </button>
      </div>

      <nav
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '0.6rem 3rem',
          maxWidth: '1040px',
          marginBlock: '2rem',
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => {
              onClose();
              item.action();
            }}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: '1px solid rgba(232,228,224,0.1)',
              padding: '0.95rem 0',
              textAlign: 'left',
              color: '#E8E4E0',
              display: 'flex',
              alignItems: 'baseline',
              gap: '1.1rem',
              transition: 'padding-left 0.22s ease, color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.paddingLeft = '0.65rem';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.paddingLeft = '0';
            }}
          >
            <span
              className="mono tnum"
              style={{ fontSize: '0.78rem', color: '#857878', letterSpacing: '0.08em' }}
            >
              {item.num}
            </span>
            <span
              style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.5rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
              }}
            >
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid rgba(232,228,224,0.12)',
        }}
      >
        <div
          className="mono tnum"
          style={{ fontSize: '0.76rem', letterSpacing: '0.12em', color: '#9D9191' }}
        >
          LOCAL TIME — {timeStr.toUpperCase()} · {PROFILE.educationBadge}
        </div>
        <button
          type="button"
          className="footer-btn-light"
          onClick={() => {
            onClose();
            onOpenHire();
          }}
        >
          <span>Get in touch</span>
          <span className="circle">
            <ArrowRight size={15} />
          </span>
        </button>
      </div>
    </div>
  );
}
