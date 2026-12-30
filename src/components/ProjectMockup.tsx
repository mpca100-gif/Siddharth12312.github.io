import {
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  Layers,
  Lock,
  MessageSquare,
  Send,
  Shield,
  ShoppingBag,
  Sparkles,
  BarChart3,
  Terminal,
  Trophy,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

function StudioDisplayFrame({ title, accent, children }: { title: string; accent?: string; children: React.ReactNode }) {
  return (
    <div
      className="studio-display-frame"
      style={{
        maxWidth: '940px',
        margin: '0 auto',
        borderRadius: '1.35rem',
        border: '1px solid var(--line)',
        background: 'var(--panel)',
        overflow: 'hidden',
        boxShadow: '0 28px 60px -24px rgba(0, 0, 0, 0.34)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.7rem 1.15rem',
          borderBottom: '1px solid var(--line)',
          background: 'var(--surface)',
        }}
      >
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#D47164' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#DFB35B' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#6D9A6B' }} />
        </div>
        <div
          className="mono"
          style={{
            fontSize: '0.72rem',
            color: 'var(--muted)',
            padding: '0.2rem 0.85rem',
            borderRadius: '999px',
            background: 'var(--bg)',
            border: '1px solid var(--line)',
          }}
        >
          {title}
        </div>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: accent ?? 'var(--accent)',
            opacity: 0.75,
          }}
        />
      </div>
      <div style={{ padding: 'clamp(1rem, 2.5vw, 1.65rem)' }}>{children}</div>
    </div>
  );
}

export function ProjectMockup({ type }: { type: ProjectItem['mockupType'] }) {
  const [emsRole, setEmsRole] = useState<'Admin' | 'Manager' | 'Employee'>('Admin');
  const [cartCount, setCartCount] = useState(2);
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const [chatChannel, setChatChannel] = useState<'#dev-sync' | '#architecture' | '#releases'>('#dev-sync');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { from: 'peer', author: 'Aarav', time: '04:12', text: 'WebSocket channel connected on Express + Node.' },
    { from: 'me', author: 'Siddharth', time: '04:13', text: 'Pushed RBAC middleware & query index updates!' },
  ]);
  const [recipeCat, setRecipeCat] = useState<'All' | 'Quick' | 'Artisan'>('All');
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['A2', 'B3']);
  const [ragTab, setRagTab] = useState(0);

  if (type === 'ems') {
    const perms: Record<typeof emsRole, { stats: string[]; items: string[] }> = {
      Admin: {
        stats: ['248 Active Staff', '3 RBAC Tiers', '100% Jest Pass'],
        items: [
          'Provision Admin, Manager & Employee permissions',
          'Configure NextAuth v5 + Google OAuth & bcrypt hashing',
          'Inspect MongoDB query benchmarks (~30% faster lookups)',
        ],
      },
      Manager: {
        stats: ['18 Direct Reports', '4 Pending Leaves', '96% SLA'],
        items: [
          'Approve department leave schedules & sprint capacity',
          'Review team attendance and milestone velocity',
          'Export filtered department reports via REST API',
        ],
      },
      Employee: {
        stats: ['Verified Session', '14 Leave Balance', 'OAuth 2.0'],
        items: [
          'Access personal profile, role details & pay history',
          'Submit time-off requests with live status tracking',
          'Protected routes verified by NextAuth v5 middleware',
        ],
      },
    };

    return (
      <StudioDisplayFrame title="ems.nextauth.app/dashboard" accent="#3A6096">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1.1rem' }}>
          {/* Left Role Sidebar */}
          <div
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: '1rem',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '0.85rem',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                <Shield size={16} />
                <span>Switch Role View</span>
              </div>
              <div style={{ display: 'grid', gap: '0.45rem' }}>
                {(['Admin', 'Manager', 'Employee'] as const).map((r) => {
                  const active = emsRole === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setEmsRole(r)}
                      style={{
                        textAlign: 'left',
                        padding: '0.6rem 0.85rem',
                        borderRadius: '0.7rem',
                        border: `1px solid ${active ? 'var(--ink)' : 'var(--line)'}`,
                        background: active ? 'var(--ink)' : 'var(--panel)',
                        color: active ? 'var(--bg)' : 'var(--ink)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span>{r}</span>
                      <Lock size={13} style={{ opacity: active ? 0.9 : 0.45 }} />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
              Dockerized Next.js · Jest Verified
            </div>
          </div>

          {/* Right Dashboard Body */}
          <div style={{ display: 'grid', gap: '0.85rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
              {perms[emsRole].stats.map((stat) => (
                <div
                  key={stat}
                  style={{
                    padding: '0.7rem 0.8rem',
                    borderRadius: '0.8rem',
                    background: 'var(--surface)',
                    border: '1px solid var(--line)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  {stat}
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gap: '0.55rem' }}>
              {perms[emsRole].items.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: '0.7rem 0.9rem',
                    borderRadius: '0.8rem',
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                  }}
                >
                  <CheckCircle2 size={15} style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'shopbase') {
    const items = [
      { name: 'Minimal Desk Lamp', tag: 'Workspace', price: '₹2,499' },
      { name: 'Mechanical Keycap Set', tag: 'Peripherals', price: '₹1,899' },
      { name: 'Aluminum Stand', tag: 'Accessories', price: '₹3,199' },
    ];
    return (
      <StudioDisplayFrame title="shopbase.web.app/catalog" accent="#4F6B99">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <ShoppingBag size={17} />
            <strong style={{ fontSize: '0.98rem' }}>ShopBase Storefront</strong>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
              · Express API + MongoDB
            </span>
          </div>
          <span className="mono tnum" style={{ fontSize: '0.75rem', padding: '0.32rem 0.75rem', borderRadius: 999, background: 'var(--ink)', color: 'var(--bg)' }}>
            Bag ({cartCount}) · JWT Protected
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.8rem' }}>
          {items.map((item) => (
            <div
              key={item.name}
              style={{
                padding: '0.95rem',
                borderRadius: '0.95rem',
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--muted)', textTransform: 'uppercase' }}>
                  {item.tag}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.2rem' }}>{item.name}</div>
                <div className="mono tnum" style={{ fontSize: '0.84rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
                  {item.price}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartCount((c) => c + 1);
                  setAddedItem(item.name);
                }}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '0.65rem',
                  border: 'none',
                  background: addedItem === item.name ? 'var(--accent)' : 'var(--ink)',
                  color: '#fff',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                }}
              >
                {addedItem === item.name ? 'Added to Bag ✓' : '+ Add to Bag'}
              </button>
            </div>
          ))}
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'chat') {
    const sendMsg = () => {
      const trimmed = chatInput.trim();
      if (!trimmed) return;
      setMessages((m) => [
        ...m,
        { from: 'me', author: 'You', time: 'now', text: trimmed },
        { from: 'peer', author: 'WS Server', time: 'now', text: `Broadcast to ${chatChannel}: "${trimmed}"` },
      ]);
      setChatInput('');
    };

    return (
      <StudioDisplayFrame title={`ws://realtime-chat.node/${chatChannel.slice(1)}`} accent="#3E8267">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '0.95rem', padding: '0.9rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--muted)', marginBottom: '0.6rem', letterSpacing: '0.1em' }}>
              LIVE CHANNELS
            </div>
            <div style={{ display: 'grid', gap: '0.4rem' }}>
              {(['#dev-sync', '#architecture', '#releases'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChatChannel(ch)}
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '0.65rem',
                    border: `1px solid ${chatChannel === ch ? 'var(--ink)' : 'transparent'}`,
                    background: chatChannel === ch ? 'var(--ink)' : 'transparent',
                    color: chatChannel === ch ? 'var(--bg)' : 'var(--ink)',
                    fontSize: '0.83rem',
                    fontWeight: 600,
                  }}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.75rem' }}>
            <div style={{ display: 'grid', gap: '0.5rem', maxHeight: 165, overflowY: 'auto' }}>
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    justifySelf: m.from === 'me' ? 'end' : 'start',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '0.85rem',
                    background: m.from === 'me' ? 'var(--ink)' : 'var(--surface)',
                    color: m.from === 'me' ? 'var(--bg)' : 'var(--ink)',
                    fontSize: '0.82rem',
                    maxWidth: '88%',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', opacity: 0.65, marginBottom: '0.15rem' }}>
                    {m.author} · {m.time}
                  </div>
                  {m.text}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMsg()}
                placeholder={`Message ${chatChannel}...`}
                style={{
                  flex: 1,
                  padding: '0.55rem 0.85rem',
                  borderRadius: '0.7rem',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                  color: 'var(--ink)',
                  fontSize: '0.82rem',
                }}
              />
              <button
                type="button"
                onClick={sendMsg}
                aria-label="Send WebSocket test message"
                style={{
                  padding: '0.55rem 0.9rem',
                  borderRadius: '0.7rem',
                  border: 'none',
                  background: 'var(--ink)',
                  color: 'var(--bg)',
                }}
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'recipe') {
    const recipes = [
      { title: 'Spiced Masala Chai', cat: 'Quick', time: '10 min' },
      { title: 'Sourdough Focaccia', cat: 'Artisan', time: '45 min' },
      { title: 'Roasted Tomato Basil Soup', cat: 'Quick', time: '25 min' },
    ].filter((r) => recipeCat === 'All' || r.cat === recipeCat);

    return (
      <StudioDisplayFrame title="recipe-sharing.nextjs.app">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.6rem' }}>
          <strong style={{ fontSize: '0.95rem' }}>Curated Recipes</strong>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {(['All', 'Quick', 'Artisan'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setRecipeCat(c)}
                style={{
                  padding: '0.35rem 0.8rem',
                  borderRadius: 999,
                  border: `1px solid ${recipeCat === c ? 'var(--ink)' : 'var(--line)'}`,
                  background: recipeCat === c ? 'var(--ink)' : 'var(--surface)',
                  color: recipeCat === c ? 'var(--bg)' : 'var(--ink)',
                  fontSize: '0.76rem',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.75rem' }}>
          {recipes.map((r) => (
            <div key={r.title} style={{ padding: '0.95rem', borderRadius: '0.9rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>
                {r.cat.toUpperCase()} · {r.time}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem', marginTop: '0.3rem' }}>{r.title}</div>
            </div>
          ))}
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'bus') {
    const seats = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4'];
    const toggle = (seat: string) =>
      setSelectedSeats((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]));

    return (
      <StudioDisplayFrame title="interactive-seat-booking.html" accent="#A66B43">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.1rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.7rem', fontSize: '0.82rem' }}>
              <strong>Select Seats</strong>
              <span className="mono" style={{ color: 'var(--muted)' }}>Front / Driver →</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.45rem' }}>
              {seats.map((seat) => {
                const active = selectedSeats.includes(seat);
                return (
                  <button
                    key={seat}
                    type="button"
                    onClick={() => toggle(seat)}
                    className="mono"
                    style={{
                      padding: '0.6rem',
                      borderRadius: '0.6rem',
                      border: `1px solid ${active ? 'var(--ink)' : 'var(--line)'}`,
                      background: active ? 'var(--ink)' : 'var(--surface)',
                      color: active ? 'var(--bg)' : 'var(--ink)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                    }}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '1rem', padding: '1rem', display: 'grid', gap: '0.65rem' }}>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>BOOKING SUMMARY</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 800 }} className="tnum">
              ₹{selectedSeats.length * 450}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              Seats: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None selected'}
            </div>
            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '0.65rem', fontSize: '0.76rem', color: 'var(--muted)' }}>
              Also built: Customer Segmentation Landing Page (React, Vite, Tailwind) &amp; Flower Shop Website
            </div>
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'resume-analyzer') {
    return (
      <StudioDisplayFrame title="ai-resume-analyzer.py · RAG Matcher" accent="#8B5A7A">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.7rem' }}>
              <FileText size={15} />
              <span>Extracted Resume Signals</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {['Next.js', 'TypeScript', 'Python', 'LangChain', 'RAG', 'OpenAI API', 'Vector DB', 'Docker'].map((kw) => (
                <span key={kw} className="skill-pill" style={{ fontSize: '0.74rem' }}>
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)', display: 'grid', gap: '0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={15} /> Vector Similarity Score
              </span>
              <span className="mono" style={{ fontSize: '0.76rem', padding: '0.22rem 0.65rem', borderRadius: 999, background: '#5E8557', color: '#fff' }}>
                92% Match
              </span>
            </div>
            <div style={{ height: '7px', background: 'var(--bg)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: '92%', height: '100%', background: '#5E8557' }} />
            </div>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
              Measured impact: ~50% reduction in manual resume screening time
            </div>
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'rag-qa') {
    const stages = [
      { label: '1. Ingest', code: 'loader.load_documents(["spec.pdf", "handbook.md"])', detail: 'Parses multi-format documents and strips formatting noise.' },
      { label: '2. Chunk', code: 'RecursiveCharacterTextSplitter(chunk_size=800, overlap=120)', detail: 'Preserves context boundaries across overlapping semantic passages.' },
      { label: '3. Embed', code: 'vector_store.add_embeddings(embeddings.embed_documents(chunks))', detail: 'Indexes dense vector representations inside Vector DB.' },
      { label: '4. Synthesize', code: 'qa_chain.invoke({ context: top_k_docs, query })', detail: 'Generates grounded answers directly backed by retrieved chunks.' },
    ];
    return (
      <StudioDisplayFrame title="langchain-rag-pipeline.py" accent="#7B4E6E">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.45rem', marginBottom: '0.9rem' }}>
          {stages.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setRagTab(idx)}
              className="mono"
              style={{
                padding: '0.6rem 0.4rem',
                borderRadius: '0.7rem',
                border: `1px solid ${ragTab === idx ? 'var(--ink)' : 'var(--line)'}`,
                background: ragTab === idx ? 'var(--ink)' : 'var(--surface)',
                color: ragTab === idx ? 'var(--bg)' : 'var(--ink)',
                fontSize: '0.75rem',
                fontWeight: 600,
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div style={{ padding: '1rem', borderRadius: '0.9rem', background: 'var(--surface)', border: '1px solid var(--line)', display: 'grid', gap: '0.5rem' }}>
          <code className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink)' }}>
            {stages[ragTab].code}
          </code>
          <div style={{ fontSize: '0.86rem', color: 'var(--muted)', lineHeight: 1.5 }}>{stages[ragTab].detail}</div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'whatsapp') {
    return (
      <StudioDisplayFrame title="client-site.com + WhatsApp Chatbot" accent="#5E8557">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)', display: 'grid', gap: '0.55rem' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>PRODUCTION CLIENT WEBSITES</div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>Website On Call Deployments</div>
            <div style={{ fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.55 }}>
              Interactive React UI enhancements, bug resolution across live client repos, and AI-assisted development for ~30% faster turnaround.
            </div>
          </div>

          <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)', display: 'grid', gap: '0.55rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.86rem' }}>
              <MessageSquare size={15} color="#5B8C5A" />
              <span>WhatsApp Customer Bridge</span>
            </div>
            <div style={{ padding: '0.65rem 0.85rem', borderRadius: '0.75rem', background: 'var(--bg)', fontSize: '0.8rem' }}>
              &ldquo;Hi! Welcome — pick a topic below to connect directly on WhatsApp.&rdquo;
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {['Request Quote', 'Book Consultation', 'Support'].map((chip) => (
                <span key={chip} className="skill-pill" style={{ fontSize: '0.73rem' }}>
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'aws-docker') {
    return (
      <StudioDisplayFrame title="cloud-architecture.yaml" accent="#5E8557">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.8rem' }}>
          {[
            { icon: <Layers size={16} />, k: 'CI/CD & Containers', v: 'GitHub Actions pipelines · Dockerized Node & Next.js services · Linux' },
            { icon: <Cpu size={16} />, k: 'AWS Cloud Layer', v: 'EC2 compute instances · S3 object storage · Isolated VPC networking' },
            { icon: <Database size={16} />, k: 'Databases & Testing', v: 'MongoDB · PostgreSQL · Pinecone · ChromaDB · Jest & Postman API checks' },
          ].map((row) => (
            <div
              key={row.k}
              style={{
                padding: '1rem',
                borderRadius: '0.95rem',
                background: 'var(--surface)',
                border: '1px solid var(--line)',
                display: 'grid',
                gap: '0.45rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.88rem' }}>
                {row.icon}
                <span>{row.k}</span>
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.8rem', lineHeight: 1.5 }}>{row.v}</div>
            </div>
          ))}
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'python-cli') {
    return (
      <StudioDisplayFrame title="python — terminal" accent="#2F6F6A">
        <div className="mono" style={{ fontSize: '0.82rem', lineHeight: 1.9 }}>
          <div><Terminal size={16} color="#2F6F6A" /> $ python main.py --help</div>
          <div style={{ color: 'var(--muted)' }}>usage: clean, testable command-line tools</div>
          <div>$ python -m unittest</div>
          <div style={{ color: '#2F6F6A', fontWeight: 700 }}>OK — all tests passed</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.8rem' }}>
            {['argparse', 'pathlib', 'secrets', 'unittest'].map((tool) => (
              <span key={tool} className="skill-pill" style={{ fontSize: '0.76rem' }}>{tool}</span>
            ))}
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'data-analytics') {
    return (
      <StudioDisplayFrame title="pandas — insights dashboard" accent="#2F6F6A">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          <div>
            <BarChart3 size={20} color="#2F6F6A" />
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: '0.5rem' }}>CLEAN → AGGREGATE → VISUALISE</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.03em', marginTop: '0.3rem' }}>Decision-ready insights</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginTop: '0.3rem' }}>KPIs, segments and trends from raw sales and customer data.</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.55rem', height: '9rem' }}>
            {[42, 58, 50, 74, 66, 92].map((height, index) => (
              <div key={index} style={{ flex: 1, height: height + '%', borderRadius: '0.4rem 0.4rem 0 0', background: index === 5 ? '#2F6F6A' : 'var(--line)' }} />
            ))}
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  if (type === 'leetcode') {
    return (
      <StudioDisplayFrame title="leetcode.com/u/sidpratap3456" accent="#9F613F">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
            <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>PROBLEM SOLVING</div>
            <div style={{ fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginTop: '0.25rem' }} className="tnum">
              450+
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)', marginTop: '0.25rem' }}>
              Data Structures &amp; Algorithms solved on LeetCode
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {['Arrays & Hashing', 'Graphs & BFS/DFS', 'Dynamic Programming', 'Binary Trees', 'Sliding Window', 'OOP & DBMS', 'OS & Networks', 'System Design Basics'].map(
              (topic) => (
                <span key={topic} className="skill-pill" style={{ fontSize: '0.76rem' }}>
                  {topic}
                </span>
              )
            )}
          </div>
        </div>
      </StudioDisplayFrame>
    );
  }

  return (
    <StudioDisplayFrame title="achievements-and-leadership.md" accent="#9F613F">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.8rem' }}>
        <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
          <Trophy size={17} color="#C7923E" />
          <div style={{ fontWeight: 700, marginTop: '0.45rem', fontSize: '0.9rem' }}>5th Position — India Open Marathon</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.25rem' }}>Also competed in Bhopal Hackathon</div>
        </div>
        <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
          <FileText size={17} />
          <div style={{ fontWeight: 700, marginTop: '0.45rem', fontSize: '0.9rem' }}>Technical Content Writer</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.25rem' }}>Web3 &amp; Modern Dev at Current Technical Literature</div>
        </div>
        <div style={{ padding: '1rem', borderRadius: '0.95rem', background: 'var(--surface)', border: '1px solid var(--line)' }}>
          <Users size={17} />
          <div style={{ fontWeight: 700, marginTop: '0.45rem', fontSize: '0.9rem' }}>Placement Coordinator</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.25rem' }}>PW Skills (PwC-certified) &amp; GitHub Open Source</div>
        </div>
      </div>
    </StudioDisplayFrame>
  );
}
