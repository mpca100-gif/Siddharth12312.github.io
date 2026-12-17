import { ExternalLink, RotateCw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

interface AbilityCardModalProps {
  open: boolean;
  onClose: () => void;
}

export function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 40 });
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!open) return;
    setFlipped(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.4,
      vy: -0.25 - Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.65,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const e of embers) {
        e.y += e.vy;
        e.x += e.vx;
        if (e.y < -10) {
          e.y = canvas.height + 10;
          e.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 180, 92, ${e.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  if (!open) return null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 22,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 40 });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Siddharth Sengar Ability Card"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 88,
        background: 'radial-gradient(circle at 50% 42%, #241913 0%, #0d0a09 75%)',
        color: '#EDE4D8',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.25rem, 3vw, 2.5rem)',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            className="mono"
            style={{ fontSize: '0.76rem', letterSpacing: '0.2em', color: '#CBB89D' }}
          >
            SIDDHARTH SINGH SENGAR
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.05rem',
              color: '#9C8D7B',
            }}
          >
            Ability card
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(235, 200, 130, 0.35)',
              color: '#F3E7D3',
              fontSize: '0.82rem',
            }}
          >
            <RotateCw size={14} />
            Flip card
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#F3E7D3',
              fontSize: '0.82rem',
            }}
          >
            <X size={14} />
            Close
          </button>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          perspective: '1300px',
          flex: 1,
        }}
      >
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onDoubleClick={() => setFlipped((f) => !f)}
          style={{
            width: 'min(390px, 90vw)',
            aspectRatio: '3 / 4.28',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
            transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            cursor: 'grab',
            position: 'relative',
          }}
        >
          {/* FRONT */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              borderRadius: '1.35rem',
              padding: '14px',
              background:
                'linear-gradient(145deg, #F1D88A 0%, #9E7428 28%, #5D3D4A 52%, #DFBE6A 82%, #7D591D 100%)',
              boxShadow: '0 34px 90px rgba(0, 0, 0, 0.72), 0 0 42px rgba(226, 179, 89, 0.18)',
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: '1rem',
                background: 'linear-gradient(180deg, #6E4F5E 0%, #4A3340 58%, #36242E 100%)',
                border: '2px solid #DFBE6B',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Holographic Prism Foil & Glare */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  zIndex: 5,
                  mixBlendMode: 'soft-light',
                  background: `
                    linear-gradient(${115 + tilt.ry * 2}deg, transparent 15%, rgba(255, 224, 150, 0.28) 38%, rgba(168, 225, 255, 0.24) 52%, rgba(255, 175, 225, 0.24) 66%, transparent 85%),
                    radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,248,220,0.45), transparent 52%)
                  `,
                }}
              />

              {/* Name Plate */}
              <div
                style={{
                  background: 'linear-gradient(180deg, #F6EFE2 0%, #E7DCC7 100%)',
                  border: '2px solid #CFA852',
                  borderRadius: '999px',
                  padding: '0.45rem 1rem',
                  textAlign: 'center',
                  color: '#1E1815',
                  fontWeight: 800,
                  fontSize: '1.18rem',
                  letterSpacing: '-0.02em',
                  position: 'relative',
                }}
              >
                {PROFILE.fullName}
              </div>

              {/* Art Frame */}
              <div
                style={{
                  marginTop: '10px',
                  flex: '0 0 42%',
                  borderRadius: '0.6rem',
                  border: '2px solid #D3AD58',
                  background: '#1E171B',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="portrait.jpg"
                  alt={PROFILE.fullName}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 15%',
                    display: 'block',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(125deg, rgba(235, 195, 115, 0.14) 0%, transparent 45%, rgba(182, 110, 145, 0.14) 100%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>

              {/* Divider Ribbon */}
              <div
                style={{
                  margin: '8px 0',
                  background: 'linear-gradient(180deg, #F4ECE0 0%, #E3D6BF 100%)',
                  border: '1.5px solid #CFA852',
                  borderRadius: '999px',
                  textAlign: 'center',
                  padding: '0.2rem 0.6rem',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '0.78rem',
                  color: '#3A2B20',
                }}
              >
                React · Next.js · Node.js · Python · RAG
              </div>

              {/* Parchment Stat Box */}
              <div
                style={{
                  background: 'linear-gradient(180deg, #F6EFE2 0%, #EAE0CC 100%)',
                  border: '2px solid #CFA852',
                  borderRadius: '0.75rem',
                  padding: '0.75rem 0.9rem',
                  color: '#201914',
                  display: 'grid',
                  gap: '0.45rem',
                }}
              >
                {PROFILE.abilityStats.map((stat) => (
                  <div
                    key={stat.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      fontSize: '0.82rem',
                    }}
                  >
                    <span style={{ fontWeight: 700 }}>{stat.label}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span style={{ fontSize: '0.65rem', letterSpacing: '1px', color: '#4B3726' }}>
                        {'◆'.repeat(stat.dots)}
                        {'◇'.repeat(10 - stat.dots)}
                      </span>
                      <strong className="tnum" style={{ minWidth: '1.3rem', textAlign: 'right' }}>
                        {stat.score}
                      </strong>
                    </span>
                  </div>
                ))}
              </div>

              {/* Meta Footer */}
              <div
                style={{
                  marginTop: '8px',
                  background: 'linear-gradient(180deg, #F4ECE0 0%, #E3D6BF 100%)',
                  border: '1.5px solid #CFA852',
                  borderRadius: '0.6rem',
                  padding: '0.35rem 0.65rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.68rem',
                  color: '#2E231A',
                }}
              >
                {PROFILE.abilityMeta.map((m) => (
                  <span key={m.key}>
                    <span style={{ opacity: 0.65 }}>{m.key} </span>
                    <strong>{m.value}</strong>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              borderRadius: '1.35rem',
              padding: '14px',
              background:
                'linear-gradient(145deg, #F1D88A 0%, #9E7428 28%, #3B2834 52%, #DFBE6A 82%, #7D591D 100%)',
              boxShadow: '0 34px 90px rgba(0, 0, 0, 0.72)',
            }}
          >
            <div
              style={{
                height: '100%',
                borderRadius: '1rem',
                background: '#22191E',
                border: '2px solid #DFBE6B',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                color: '#F3E9D8',
                overflow: 'hidden',
              }}
            >
              <div>
                <div
                  className="mono"
                  style={{ fontSize: '0.7rem', letterSpacing: '0.16em', color: '#DFBE6B' }}
                >
                  VERIFIED ARSENAL
                </div>
                <h3 style={{ margin: '0.3rem 0 0.75rem', fontSize: '1.25rem' }}>
                  Core Stack &amp; Credentials
                </h3>
                <div style={{ display: 'grid', gap: '0.55rem', fontSize: '0.74rem' }}>
                  {SKILL_GROUPS.slice(0, 6).map((group) => (
                    <div key={group.category}>
                      <span style={{ color: '#D8BA75', fontWeight: 700 }}>{group.category}: </span>
                      <span style={{ color: '#D8CFC6' }}>{group.items.join(' · ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid rgba(223, 190, 107, 0.25)',
                  paddingTop: '0.75rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  fontSize: '0.76rem',
                }}
              >
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#F1D88A' }}
                >
                  GitHub <ExternalLink size={12} />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#F1D88A' }}
                >
                  LinkedIn <ExternalLink size={12} />
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: '#F1D88A' }}
                >
                  LeetCode <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mono"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          fontSize: '0.72rem',
          letterSpacing: '0.2em',
          color: '#A79783',
        }}
      >
        HOVER TO TILT · DOUBLE-CLICK TO FLIP
      </div>
    </div>
  );
}
