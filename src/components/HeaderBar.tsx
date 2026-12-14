import { ArrowLeft, Menu } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeaderBarProps {
  onOpenMenu: () => void;
  activeSubpage: string | null;
  onBackToDoors: () => void;
}

export function formatLocalTime(now: Date) {
  const timeStr = now
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toLowerCase()
    .replace(' ', '');

  const dateStr = now.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return { timeStr, dateStr };
}

export function HeaderBar({ onOpenMenu, activeSubpage, onBackToDoors }: HeaderBarProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const { timeStr, dateStr } = formatLocalTime(now);

  return (
    <header className={`top-header ${activeSubpage ? 'is-subpage' : ''}`}>
      <div className="shell top-header-inner">
        {activeSubpage ? (
          <button type="button" className="header-pill" onClick={onBackToDoors}>
            <ArrowLeft size={15} />
            <span>Back to the doors</span>
          </button>
        ) : (
          <button
            type="button"
            className="header-pill"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={16} />
            <span style={{ letterSpacing: '0.08em', fontSize: '0.78rem', fontWeight: 600 }}>
              MENU
            </span>
          </button>
        )}

        {activeSubpage ? (
          <button
            type="button"
            className="header-pill"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={16} />
            <span>Menu</span>
          </button>
        ) : (
          <div className="header-pill header-time-pill tnum" aria-label="Local time">
            <span>Local time</span>
            <strong>{timeStr}</strong>
            <span style={{ opacity: 0.45 }}>·</span>
            <span>{dateStr}</span>
          </div>
        )}
      </div>
    </header>
  );
}
