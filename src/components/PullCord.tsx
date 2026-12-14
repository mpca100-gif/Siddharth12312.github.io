import { useState } from 'react';

interface PullCordProps {
  mode: 'light' | 'dark';
  onToggle: () => void;
}

export function PullCord({ mode, onToggle }: PullCordProps) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    onToggle();
    window.setTimeout(() => setPulled(false), 320);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={mode === 'dark'}
      aria-label={mode === 'dark' ? 'Switch to light mode (pull the cord)' : 'Dark mode (pull the cord)'}
      title={mode === 'dark' ? 'Pull cord for light mode' : 'Pull cord for dark mode'}
      className={`pull-cord-btn ${pulled ? 'is-pulled' : ''}`}
      onClick={handlePull}
    >
      <span className="pull-cord-rope" />
      <span className="pull-cord-ferrule" />
      <span className="pull-cord-acorn" />
    </button>
  );
}
