import { ArrowUpRight, Check, Copy, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface HireMeModalProps {
  open: boolean;
  onClose: () => void;
}

const ENGAGEMENT_OPTIONS = [
  'Full-Stack / Software Engineer Role',
  'AI / GenAI & RAG Application',
  'Next.js Website or SaaS MVP',
  'Internship / Collaborations',
  'Question about my work',
];

const STACK_FOCUS_OPTIONS = [
  'Next.js + TypeScript + MongoDB/PostgreSQL',
  'Python + LangChain + RAG / Vector DB',
  'Node.js + Express + WebSockets + Auth',
  'WhatsApp Chatbot & Client Integrations',
  'Open to your stack',
];

export function HireMeModal({ open, onClose }: HireMeModalProps) {
  const [step, setStep] = useState(1);
  const [need, setNeed] = useState(ENGAGEMENT_OPTIONS[0]);
  const [stackFocus, setStackFocus] = useState(STACK_FOCUS_OPTIONS[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const totalSteps = 4;
  const pct = (step / totalSteps) * 100;

  const summaryText = [
    `Hi Siddharth,`,
    `Inquiry: ${need}`,
    `Focus: ${stackFocus}`,
    name ? `From: ${name}${contact ? ` (${contact})` : ''}` : null,
    notes ? `Details: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Siddharth"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 85,
        background: 'rgba(18, 16, 16, 0.55)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(540px, 100%)',
          borderRadius: '1.85rem',
          background: 'var(--panel)',
          color: 'var(--ink)',
          border: '1px solid var(--line)',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.35)',
          padding: 'clamp(1.4rem, 3vw, 2.2rem)',
          position: 'relative',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: '2.2rem',
            height: '2.2rem',
            borderRadius: '50%',
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            color: 'var(--ink)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>

        <div className="status-dot-row" style={{ fontSize: '0.82rem' }}>
          <span className="status-dot" />
          <span>Get in touch</span>
        </div>

        <h2
          style={{
            margin: '0.6rem 0 0.25rem',
            fontSize: 'clamp(1.6rem, 3vw, 2.05rem)',
            letterSpacing: '-0.03em',
            fontWeight: 800,
          }}
        >
          Tell me what you need built.
        </h2>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>
          Quick 4-step brief — or connect straight via LinkedIn or GitHub.
        </p>

        <div
          style={{
            marginTop: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
          }}
        >
          <span className="mono tnum" style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
            {step} of {totalSteps}
          </span>
          <div
            style={{
              flex: 1,
              height: '3px',
              background: 'var(--line)',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                background: 'var(--ink)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: '1.4rem' }}>
          {step === 1 && (
            <>
              <div style={{ fontWeight: 700, marginBottom: '0.8rem' }}>What are you looking for?</div>
              <div style={{ display: 'grid', gap: '0.55rem' }}>
                {ENGAGEMENT_OPTIONS.map((option) => {
                  const selected = need === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setNeed(option)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        textAlign: 'left',
                        padding: '0.8rem 1rem',
                        borderRadius: '0.9rem',
                        background: selected ? 'var(--surface)' : 'transparent',
                        border: `1px solid ${selected ? 'var(--ink)' : 'var(--line)'}`,
                        color: 'var(--ink)',
                        fontSize: '0.92rem',
                        fontWeight: selected ? 600 : 400,
                      }}
                    >
                      <span
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          border: `2px solid ${selected ? 'var(--ink)' : 'var(--muted)'}`,
                          background: selected ? 'var(--ink)' : 'transparent',
                          flexShrink: 0,
                        }}
                      />
                      {option}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ fontWeight: 700, marginBottom: '0.8rem' }}>Preferred stack or domain?</div>
              <div style={{ display: 'grid', gap: '0.55rem' }}>
                {STACK_FOCUS_OPTIONS.map((option) => {
                  const selected = stackFocus === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setStackFocus(option)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        textAlign: 'left',
                        padding: '0.8rem 1rem',
                        borderRadius: '0.9rem',
                        background: selected ? 'var(--surface)' : 'transparent',
                        border: `1px solid ${selected ? 'var(--ink)' : 'var(--line)'}`,
                        color: 'var(--ink)',
                        fontSize: '0.92rem',
                        fontWeight: selected ? 600 : 400,
                      }}
                    >
                      <span
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          border: `2px solid ${selected ? 'var(--ink)' : 'var(--muted)'}`,
                          background: selected ? 'var(--ink)' : 'transparent',
                          flexShrink: 0,
                        }}
                      />
                      {option}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {step === 3 && (
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              <div style={{ fontWeight: 700 }}>Your details &amp; project context</div>
              <input
                type="text"
                placeholder="Your name or company"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '0.85rem',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  color: 'var(--ink)',
                  fontFamily: 'inherit',
                  fontSize: '0.92rem',
                }}
              />
              <input
                type="text"
                placeholder="Email or LinkedIn handle"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '0.85rem',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  color: 'var(--ink)',
                  fontFamily: 'inherit',
                  fontSize: '0.92rem',
                }}
              />
              <textarea
                rows={3}
                placeholder="Briefly describe the role, timeline, or product idea..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '0.85rem',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  color: 'var(--ink)',
                  fontFamily: 'inherit',
                  fontSize: '0.92rem',
                  resize: 'vertical',
                }}
              />
            </div>
          )}

          {step === 4 && (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div style={{ fontWeight: 700 }}>Ready to send</div>
              <pre
                className="mono"
                style={{
                  margin: 0,
                  padding: '1rem',
                  borderRadius: '0.95rem',
                  background: 'var(--surface)',
                  border: '1px solid var(--line)',
                  fontSize: '0.8rem',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.55,
                  color: 'var(--ink)',
                }}
              >
                {summaryText}
              </pre>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <button type="button" className="btn-secondary" onClick={handleCopy}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copied brief' : 'Copy brief'}</span>
                </button>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>Message on LinkedIn</span>
                  <span className="btn-primary-circle">
                    <ExternalLink size={14} />
                  </span>
                </a>
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: '1.6rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--ink)',
                  fontWeight: 600,
                }}
              >
                ← Back
              </button>
            ) : (
              'IIT Patna MCA · Remote-first'
            )}
          </span>

          {step < totalSteps ? (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
            >
              <span>Next</span>
              <span className="btn-primary-circle">
                <ArrowUpRight size={15} />
              </span>
            </button>
          ) : (
            <button type="button" className="btn-secondary" onClick={onClose}>
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
