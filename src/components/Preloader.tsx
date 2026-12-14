import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        window.setTimeout(onDone, 360);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <div
      onClick={() => {
        setExiting(true);
        window.setTimeout(onDone, 220);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: '#131111',
        color: '#E8E4E0',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.5rem, 4vw, 3rem)',
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? 'none' : 'auto',
        transition: 'opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        cursor: 'pointer',
      }}
      aria-label="Loading portfolio"
    >
      <div
        className="mono"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          letterSpacing: '0.12em',
          color: '#857878',
          textTransform: 'uppercase',
        }}
      >
        <span>Siddharth Sengar · Portfolio</span>
        <span>Full-Stack · Next.js · AI / GenAI</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            padding: '1.1rem 1.8rem',
            borderRadius: '1.25rem',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(14px)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Siddharth Singh Sengar
          </div>
          <div style={{ fontSize: '0.84rem', color: '#9D9191', marginTop: '0.2rem' }}>
            Full-Stack &amp; AI/GenAI Engineering
          </div>
        </div>
      </div>

      <div>
        <div
          className="mono tnum"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.74rem',
            letterSpacing: '0.14em',
            color: '#9D9191',
            marginBottom: '0.75rem',
          }}
        >
          <span>OPENING UP THE WORK</span>
          <span>{String(progress).padStart(3, '0')}</span>
        </div>
        <div
          style={{
            width: '100%',
            height: '2px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: '#E8E4E0',
              transition: 'width 0.08s linear',
            }}
          />
        </div>
      </div>
    </div>
  );
}
