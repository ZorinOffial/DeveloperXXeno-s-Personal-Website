import { useEffect, useRef, useState } from 'react'

/* ── Petals ── */
const PETALS = Array.from({ length: 32 }, (_, i) => {
  const cols = ['#f7cfe0', '#f0b8cc', '#fde4ee', '#e8a8c0', '#fbd0e4', '#f2bcd4']
  return {
    id: i,
    left: `${(i * 3.2 + Math.sin(i) * 8 + 100) % 100}%`,
    duration: `${11 + (i * 1.9) % 14}s`,
    delay: `-${(i * 1.3) % 18}s`,
    w: 9 + (i % 7),
    h: 11 + (i % 5),
    fill: cols[i % cols.length],
    drift: `${((i % 11) - 5) * 48}px`,
    spin: `${150 + (i % 5) * 72}deg`,
    sway: `${((i % 9) - 4) * 30}px`,
    swayDur: `${2.8 + (i % 6) * 0.55}s`,
    spinDur: `${3 + (i % 4) * 0.7}s`,
    op: 0.5 + (i % 4) * 0.12,
  }
})

function CherryPetal({ left, duration, delay, w, h, fill, drift, spin, sway, swayDur, spinDur, op }: (typeof PETALS)[0]) {
  const s = {
    left, '--duration': duration, '--drift': drift, '--spin': spin,
    '--sway': sway, '--sway-dur': swayDur, '--spin-dur': spinDur,
    animationDelay: delay, opacity: op,
  } as React.CSSProperties
  return (
    <div className="petal" style={s}>
      <svg width={w} height={h} viewBox="0 0 10 12" fill="none">
        <path d="M5 0 C8 1 10 4 9.5 7 C9 10 7 12 5 12 C3 12 1 10 0.5 7 C0 4 2 1 5 0Z" fill={fill} opacity="0.9" />
        <path d="M5 1 C7 2 8.5 4.5 8 7 C7.5 9 6 11 5 11 C4 11 2.5 9 2 7 C1.5 4.5 3 2 5 1Z" fill="rgba(255,255,255,0.3)" />
        <line x1="5" y1="1" x2="5" y2="11" stroke="rgba(200,140,165,0.25)" strokeWidth="0.5" />
        <line x1="5" y1="5" x2="8" y2="3" stroke="rgba(200,140,165,0.15)" strokeWidth="0.4" />
        <line x1="5" y1="5" x2="2" y2="3" stroke="rgba(200,140,165,0.15)" strokeWidth="0.4" />
      </svg>
    </div>
  )
}

/* ── Stack data ── */
const LANGUAGES = ['JavaScript', 'TypeScript']
const TOOLING = ['Figma', 'VS Code', 'GitHub', 'Git', 'Docker']
const CURRENTLY_LEARNING = ['Rust', 'Go']
const STACK_TABS = ['languages', 'tooling', 'learning'] as const
type StackTab = typeof STACK_TABS[number]
const STACK_MAP: Record<StackTab, string[]> = {
  languages: LANGUAGES,
  tooling: TOOLING,
  learning: CURRENTLY_LEARNING,
}

/* ── Projects ── */
const PROJECTS = [
  { name: 'Xvesting', tag: 'Finance', year: '2024', desc: 'A clean investing tool and financial dashboard for tracking portfolios and visualizing returns without noise.', col: '#f0b8cc', href: 'https://xvesting.vercel.app' },
  { name: 'PhantomSecure', tag: 'Archive', year: '2024', desc: 'An educational archive reconstruction project — reassembling forgotten security artifacts and methodologies for study.', col: '#9b8faa', href: 'https://phantomsecure.xyz' },
  { name: 'Stack Game', tag: 'Experiment', year: '2023', desc: 'A browser stacking game. Precise timing, clean physics, and a platform that narrows with every good move.', col: '#b8ad9e', href: 'https://project-stackgame.netlify.app' },
]

const COLLABS = [
  { name: 'TerminalX', partner: null, tag: 'Simulation', desc: 'A terminal-style browser simulation — keystrokes, blinking cursors, and the texture of real command-line work.', col: '#9b8faa' },
  { name: 'SyncX', partner: 'Sync', tag: 'Automation', desc: 'A user-scripts and automation hub built with Sync. Browser extensions and workflow tools built quietly.', col: '#f0b8cc' },
]

/* ── Moon SVG ── */
function Moon() {
  return (
    <svg width="180" height="180" viewBox="0 0 180 180" fill="none" className="moon-svg">
      <defs>
        <radialGradient id="mg" cx="38%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#f5f0ff" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#ddd5f0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#b8afd8" stopOpacity="0" />
        </radialGradient>
        <filter id="moonblur">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="moonsoft">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>
      {/* Outer glow */}
      <circle cx="90" cy="90" r="85" fill="rgba(200,190,240,0.06)" filter="url(#moonblur)" />
      <circle cx="90" cy="90" r="70" fill="rgba(220,210,250,0.08)" filter="url(#moonblur)" />
      {/* Moon disc */}
      <circle cx="90" cy="90" r="52" fill="url(#mg)" filter="url(#moonsoft)" />
      {/* Crater details */}
      <circle cx="75" cy="78" r="5" fill="rgba(180,170,210,0.18)" />
      <circle cx="100" cy="95" r="3" fill="rgba(180,170,210,0.12)" />
      <circle cx="85" cy="105" r="2.5" fill="rgba(180,170,210,0.1)" />
    </svg>
  )
}

/* ── Ink brush stroke (decorative SVG) ── */
function InkStroke({ opacity = 0.06 }: { opacity?: number }) {
  return (
    <svg width="300" height="80" viewBox="0 0 300 80" fill="none" style={{ opacity }}>
      <path d="M0 40 Q30 20 80 38 Q130 55 180 35 Q230 15 280 42 Q295 48 300 44" stroke="rgba(232,223,208,0.8)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M10 55 Q50 45 90 50 Q140 58 190 48 Q240 38 290 52" stroke="rgba(232,223,208,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState<StackTab>('languages')
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Slow moon parallax
  useEffect(() => {
    const fn = () => {
      const moon = document.querySelector<HTMLElement>('.moon-wrap')
      if (moon) moon.style.transform = `translateY(${window.scrollY * 0.08}px)`
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div style={{ background: '#03030a', minHeight: '100vh', color: '#ede8e0' }}>

      {/* ── Nav ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.1rem 2.5rem',
        background: scrolled ? 'rgba(3,3,10,0.9)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f0b8cc', display: 'inline-block', boxShadow: '0 0 8px #f0b8cc' }} />
          <span style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '1.05rem', color: '#ede8e0', letterSpacing: '0.12em' }}>Mr Xeno</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Projects', 'Collab', 'About', 'Contact'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '9px',
              letterSpacing: '0.3em', textTransform: 'uppercase',
              color: 'rgba(237,232,224,0.35)', textDecoration: 'none',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f0b8cc')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(237,232,224,0.35)')}
            >{l}</a>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <header ref={heroRef} style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', paddingTop: '80px' }}>

        {/* Petals */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {PETALS.map(p => <CherryPetal key={p.id} {...p} />)}
        </div>

        {/* Moon */}
        <div className="moon-wrap" style={{ position: 'absolute', top: '7%', right: '9%', pointerEvents: 'none' }}>
          <div className="moon-pulse">
            <Moon />
          </div>
          {/* Moon halo rings */}
          <div style={{ position: 'absolute', inset: '-30px', borderRadius: '50%', border: '1px solid rgba(200,190,240,0.06)', animation: 'ringPulse 4s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', inset: '-55px', borderRadius: '50%', border: '1px solid rgba(200,190,240,0.04)', animation: 'ringPulse 4s ease-in-out infinite 0.7s' }} />
        </div>

        {/* Background ambient glow */}
        <div style={{ position: 'absolute', top: '5%', right: '5%', width: '420px', height: '420px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(155,143,170,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '3%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,184,204,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />

        {/* Vertical Japanese text - LEFT */}
        <div style={{
          position: 'absolute', left: '2.5rem', top: '50%', transform: 'translateY(-50%)',
          writingMode: 'vertical-rl', textOrientation: 'upright',
          fontFamily: "'Shippori Mincho', serif", fontSize: '13px',
          letterSpacing: '0.5em', color: 'rgba(237,232,224,0.09)',
          userSelect: 'none', pointerEvents: 'none', lineHeight: 1,
        }}>
          夜桜
        </div>

        {/* Vertical Japanese text - RIGHT */}
        <div style={{
          position: 'absolute', right: '2.5rem', top: '50%', transform: 'translateY(-50%)',
          writingMode: 'vertical-rl', textOrientation: 'upright',
          fontFamily: "'Shippori Mincho', serif", fontSize: '13px',
          letterSpacing: '0.5em', color: 'rgba(237,232,224,0.07)',
          userSelect: 'none', pointerEvents: 'none', lineHeight: 1,
        }}>
          月影
        </div>

        {/* Top ink stroke */}
        <div style={{ position: 'absolute', bottom: '14%', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
          <InkStroke opacity={0.07} />
        </div>

        {/* Hero content */}
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '640px', padding: '0 1.5rem' }}>

          {/* Kana label */}
          <div style={{ marginBottom: '2rem', opacity: 0, animation: 'riseUp 0.8s ease 0.3s forwards' }}>
            <span style={{
              fontFamily: "'Shippori Mincho', serif",
              fontSize: '0.95rem',
              color: 'rgba(240,184,204,0.5)',
              letterSpacing: '0.6em',
            }}>桜 · 月 · 影</span>
          </div>

          {/* Main heading */}
          <h1 style={{
            fontFamily: "'Shippori Mincho', serif",
            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: '#ede8e0',
            marginBottom: '1.6rem',
            opacity: 0,
            animation: 'riseUp 0.9s ease 0.55s forwards',
          }}>
            Hello, I am<br />
            <span style={{
              background: 'linear-gradient(125deg, #ede8e0 10%, #f7cfe0 45%, #c4b4d8 90%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Mr Xeno</span>
          </h1>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.9,
            color: 'rgba(237,232,224,0.48)', maxWidth: '440px', margin: '0 auto 2.5rem',
            opacity: 0, animation: 'riseUp 0.9s ease 0.8s forwards',
          }}>
            A builder of quiet things — tools, games, and experiments
            that live at the intersection of utility and curiosity.
            I work in the dark hours, where most ideas bloom.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', opacity: 0, animation: 'riseUp 0.9s ease 1.05s forwards' }}>
            <a href="#projects" className="btn-primary">View Work</a>
            <a href="#contact" className="btn-ghost">Get in Touch →</a>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', opacity: 0, animation: 'riseUp 0.9s ease 1.6s forwards' }}>
          <div className="scroll-line" />
        </div>
      </header>

      {/* ── Content ── */}
      <main style={{ maxWidth: '820px', margin: '0 auto', padding: '0 2rem' }}>

        {/* ── PROJECTS ── */}
        <section id="projects" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
          <Eyebrow num="01" label="Projects" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {PROJECTS.map((p, i) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="row-card"
                style={{ borderBottom: i < PROJECTS.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', textDecoration: 'none', display: 'block' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.55rem' }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: p.col, opacity: 0.65 }}>{p.tag}</span>
                      <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'inline-block' }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.2em', color: 'rgba(237,232,224,0.2)' }}>{p.year}</span>
                    </div>
                    <h3 style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '1.4rem', fontWeight: 600, color: '#ede8e0', marginBottom: '0.6rem', letterSpacing: '-0.01em' }}>{p.name}</h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.83rem', lineHeight: 1.8, fontWeight: 300, color: 'rgba(237,232,224,0.42)', maxWidth: '480px' }}>{p.desc}</p>
                  </div>
                  <div style={{ paddingTop: '0.2rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <div style={{ width: '32px', height: '1px', background: `${p.col}60` }} />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.2em', color: p.col, opacity: 0.6 }}>Visit ↗</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <Divider />

        {/* ── COLLAB ── */}
        <section id="collab" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
          <Eyebrow num="02" label="Collaboration" col="#9b8faa" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px,1fr))', gap: '1px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.04)' }}>
            {COLLABS.map(c => (
              <div key={c.name} className="col-card" style={{ padding: '2rem 2rem 2rem', background: '#03030a' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: c.col, opacity: 0.6 }}>{c.tag}</span>
                  {c.partner && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.2em', color: 'rgba(237,232,224,0.2)' }}>w/ {c.partner}</span>}
                </div>
                <h3 style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '1.5rem', fontWeight: 600, color: '#ede8e0', marginBottom: '0.7rem' }}>{c.name}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.83rem', lineHeight: 1.8, fontWeight: 300, color: 'rgba(237,232,224,0.42)' }}>{c.desc}</p>
                <div style={{ marginTop: '1.75rem', height: '1px', background: `linear-gradient(to right, ${c.col}35, transparent)` }} />
              </div>
            ))}
          </div>
        </section>

        <Divider />

        {/* ── ABOUT ── */}
        <section id="about" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
          <Eyebrow num="03" label="About Me" col="#b8ad9e" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', lineHeight: 1.95, fontWeight: 300, color: 'rgba(237,232,224,0.52)', marginBottom: '1.2rem' }}>
                I'm Mr. Xeno — a self-directed developer who mostly works at night. I'm creating things that are minimal, deliberate, and utilitarian. No clutter, no extras — just the essentials.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', lineHeight: 1.95, fontWeight: 300, color: 'rgba(237,232,224,0.52)', marginBottom: '1.2rem' }}>
                I'm interested in projects that are simple and deliberate. When I'm not creating, I spend my time reading, pondering, or looking up in the sky, attempting to come up with the next idea.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', lineHeight: 1.95, fontWeight: 300, color: 'rgba(237,232,224,0.52)' }}>
                FullStack &amp; Web Developer who creates efficient systems and modern UI using JavaScript &amp; TypeScript.
              </p>

              {/* Japanese quote block */}
              <div style={{ marginTop: '2rem', padding: '1.5rem', borderLeft: '2px solid rgba(240,184,204,0.25)', background: 'rgba(240,184,204,0.03)' }}>
                <div style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '1.2rem', color: 'rgba(240,184,204,0.55)', letterSpacing: '0.15em', marginBottom: '0.5rem', lineHeight: 1.6 }}>
                  静寂の中に<br />すべての答えがある
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.25em', color: 'rgba(237,232,224,0.2)' }}>
                  In silence, all answers exist.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { k: 'Location', v: 'Somewhere dark' },
                { k: 'Focus', v: 'Tools · Security · Games' },
                { k: 'Mode', v: 'Freelance + Personal' },
                { k: 'Status', v: 'Open to collabs' },
              ].map(item => (
                <div key={item.k} style={{ display: 'flex', gap: '1.25rem', padding: '1rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(240,184,204,0.4)', minWidth: '72px' }}>{item.k}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 300, color: 'rgba(237,232,224,0.6)' }}>{item.v}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── STACK ── */}
        <section id="experience" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
          <Eyebrow num="04" label="Stack" col="#9b8faa" />

          <div style={{ display: 'flex', gap: '1px', marginBottom: '1px', background: 'rgba(255,255,255,0.04)' }}>
            {STACK_TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                flex: 1, padding: '0.7rem 1.25rem', background: activeTab === tab ? 'rgba(240,184,204,0.07)' : '#03030a',
                border: 'none', borderTop: activeTab === tab ? '1px solid rgba(240,184,204,0.4)' : '1px solid transparent',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.3em',
                textTransform: 'uppercase', color: activeTab === tab ? '#f0b8cc' : 'rgba(237,232,224,0.28)',
                cursor: 'pointer', transition: 'all 0.2s', outline: 'none',
              }}>
                {tab}
              </button>
            ))}
          </div>

          <div style={{ padding: '2rem', background: 'rgba(8,8,16,0.8)', border: '1px solid rgba(255,255,255,0.04)', borderTop: 'none', minHeight: '90px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: activeTab === 'learning' ? '1rem' : '0' }}>
              {STACK_MAP[activeTab].map(item => (
                <span key={item} className="stack-pill">{item}</span>
              ))}
            </div>
            {activeTab === 'learning' && (
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.2em', color: 'rgba(237,232,224,0.2)', marginTop: '1rem' }}>
                Currently exploring — slowly.
              </p>
            )}
          </div>

          {/* All repos link */}
          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
            <a href="https://github.com/DeveloperXXeno?tab=repositories" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(240,184,204,0.45)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f0b8cc')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,184,204,0.45)')}
            >
              View all repositories ↗
            </a>
          </div>
        </section>

        <Divider />

        {/* ── CONTACT ── */}
        <section id="contact" style={{ paddingTop: '80px', paddingBottom: '120px' }}>
          <Eyebrow num="05" label="Contact" />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            {/* Left */}
            <div>
              <h3 style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '1.8rem', fontWeight: 600, color: '#ede8e0', lineHeight: 1.25, marginBottom: '1rem', letterSpacing: '-0.01em' }}>
                Let's build something<br />in the dark.
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', lineHeight: 1.85, fontWeight: 300, color: 'rgba(237,232,224,0.42)', marginBottom: '2.5rem' }}>
                Reach out for collaborations, freelance work, or just a conversation about something interesting.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {[
                  { label: 'Email', value: 'developerxeno@outlook.com', href: 'mailto:developerxeno@outlook.com' },
                  { label: 'GitHub', value: '/DeveloperXXeno', href: 'https://github.com/DeveloperXXeno' },
                  { label: 'Twitter', value: '@DeveloperXeno', href: 'https://x.com/DeveloperXeno' },
                ].map(link => (
                  <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="contact-link">
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(240,184,204,0.45)', minWidth: '58px' }}>{link.label}</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.83rem', fontWeight: 300, color: 'rgba(237,232,224,0.6)' }}>{link.value}</span>
                    <span style={{ marginLeft: 'auto', color: 'rgba(237,232,224,0.2)', fontSize: '12px' }}>↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right – form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {(['Name', 'Email'] as const).map(f => (
                <div key={f}>
                  <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(240,184,204,0.38)', display: 'block', marginBottom: '0.35rem' }}>{f}</label>
                  <input type={f === 'Email' ? 'email' : 'text'} className="field" />
                </div>
              ))}
              <div>
                <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(240,184,204,0.38)', display: 'block', marginBottom: '0.35rem' }}>Message</label>
                <textarea rows={4} className="field" style={{ resize: 'none' }} />
              </div>
              <button className="btn-send">Send Message</button>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer bar ── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(5,4,12,0.95)', backdropFilter: 'blur(12px)' }}>
        <div style={{ maxWidth: '820px', margin: '0 auto', padding: '1.5rem 2rem', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1rem' }}>
          {/* Left */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#f0b8cc', display: 'inline-block', boxShadow: '0 0 6px #f0b8cc', opacity: 0.7 }} />
            <span style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '0.85rem', color: 'rgba(237,232,224,0.3)', letterSpacing: '0.12em' }}>Mr Xeno</span>
          </div>
          {/* Center – Japanese */}
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontFamily: "'Shippori Mincho', serif", fontSize: '0.85rem', color: 'rgba(237,232,224,0.1)', letterSpacing: '0.35em' }}>
              夜桜の下で · {new Date().getFullYear()}
            </span>
          </div>
          {/* Right – links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', justifyContent: 'flex-end' }}>
            {[
              { label: 'GH', href: 'https://github.com/DeveloperXXeno' },
              { label: 'TW', href: 'https://x.com/DeveloperXeno' },
              { label: 'ML', href: 'mailto:developerxeno@outlook.com' },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.25em',
                color: 'rgba(237,232,224,0.22)', textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f0b8cc')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(237,232,224,0.22)')}
              >{l.label}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

/* ── Shared small components ── */
function Eyebrow({ num, label, col = '#f0b8cc' }: { num: string; label: string; col?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.35em', color: col, opacity: 0.45 }}>{num}</span>
      <h2 style={{ fontFamily: "'Shippori Mincho', serif", fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)', fontWeight: 600, color: '#ede8e0', letterSpacing: '-0.01em', margin: 0 }}>{label}</h2>
      <div style={{ flex: 1, height: '1px', background: `linear-gradient(to right, ${col}20, transparent)` }} />
    </div>
  )
}

function Divider() {
  return <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)' }} />
}
