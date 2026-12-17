import { Check } from 'lucide-react';
import { useState } from 'react';
import { DOORS, DisciplineId } from '../data/portfolioData';

interface DoorsSectionProps {
  onSelectDoor: (id: DisciplineId) => void;
}

export function DoorsSection({ onSelectDoor }: DoorsSectionProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeDoor = hoveredIdx !== null ? DOORS[hoveredIdx] : null;
  // Place capability panel on the side opposite the hovered door so it never covers it
  const panelAlignRight = hoveredIdx !== null && hoveredIdx < 2;

  return (
    <section id="doors" className="doors-section" aria-label="Disciplines and work">
      <div className="shell">
        <h2 className="section-heading-xl">Magic happens behind the doors</h2>
        <p className="doors-subtitle">
          Hover a door to preview capabilities, or click through to explore live project breakdowns across full-stack, GenAI, cloud, and algorithms.
        </p>

        <div className="doors-stage" onMouseLeave={() => setHoveredIdx(null)}>
          {activeDoor && (
            <div className="door-hover-panel">
              <div className={`door-hover-card ${panelAlignRight ? 'align-right' : ''}`}>
                <h3>{activeDoor.title}</h3>
                <div className="door-hover-kicker">{activeDoor.kicker}</div>
                <ul className="door-check-list">
                  {activeDoor.capabilities.map((cap) => (
                    <li key={cap}>
                      <span className="door-check-icon" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className={`doors-grid ${hoveredIdx !== null ? 'has-active' : ''}`}>
            {DOORS.map((door, idx) => {
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;

              return (
                <div
                  key={door.id}
                  className={`door-wrapper ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                >
                  <div className="door-arch-frame">
                    <div className="door-inner-shadow">
                      <button
                        type="button"
                        className="door-leaf"
                        style={{ backgroundColor: door.color }}
                        onClick={() => onSelectDoor(door.id)}
                        aria-label={`Enter ${door.title} projects`}
                      >
                        <div className="door-plaque">
                          <span className="door-plaque-glint" aria-hidden="true" />
                          <div>{door.doorLabelTop}</div>
                          <div>{door.doorLabelBottom}</div>
                        </div>

                        <div className="door-hardware" aria-hidden="true">
                          <div className="door-handle-bar" />
                          <div className="door-keyhole" />
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="door-enter-badge">Click to enter</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
