import { useState } from 'react'

export default function JoinRoom({ onJoin }) {
  const [roomId, setRoomId] = useState('')
  const [name, setName] = useState('')

  const handleJoin = (id) => {
    if (!name.trim()) return alert('Please enter your name')
    const room = id || crypto.randomUUID().slice(0, 8)
    onJoin(room, name.trim())
  }

  return (
    <div style={styles.bg}>
      {/* Glow blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />

      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#60a5fa" stroke="#60a5fa" strokeWidth="1" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={styles.logoText}>CodeSync</span>
        </div>

        <p style={styles.subtitle}>Real-time collaborative code editor</p>

        <div style={styles.divider} />

        {/* Inputs */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Your Name</label>
          <input
            style={styles.input}
            placeholder="e.g. Ali Hassan"
            value={name}
            onChange={e => setName(e.target.value)}
            onFocus={e => e.target.style.borderColor = '#60a5fa'}
            onBlur={e => e.target.style.borderColor = '#2d3748'}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Room ID <span style={styles.optional}>(optional)</span></label>
          <input
            style={styles.input}
            placeholder="Leave blank to create new room"
            value={roomId}
            onChange={e => setRoomId(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleJoin(roomId)}
            onFocus={e => e.target.style.borderColor = '#60a5fa'}
            onBlur={e => e.target.style.borderColor = '#2d3748'}
          />
        </div>

        {/* Buttons */}
        <button
          style={styles.btnPrimary}
          onClick={() => handleJoin(roomId)}
          onMouseEnter={e => e.target.style.background = 'linear-gradient(135deg,#3b82f6,#6366f1)'}
          onMouseLeave={e => e.target.style.background = 'linear-gradient(135deg,#2563eb,#4f46e5)'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
          Join Room
        </button>

        <button
          style={styles.btnSecondary}
          onClick={() => handleJoin('')}
          onMouseEnter={e => e.target.style.background = '#1e293b'}
          onMouseLeave={e => e.target.style.background = 'transparent'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create New Room
        </button>
      </div>
    </div>
  )
}

const styles = {
  bg: {
    height: '100vh', width: '100%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#0a0f1e',
    position: 'relative', overflow: 'hidden',
  },
  blob1: {
    position: 'absolute', width: 400, height: 400,
    borderRadius: '50%', filter: 'blur(120px)', opacity: 0.15,
    background: '#3b82f6', top: '-100px', left: '-100px', pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute', width: 350, height: 350,
    borderRadius: '50%', filter: 'blur(120px)', opacity: 0.12,
    background: '#8b5cf6', bottom: '-80px', right: '-80px', pointerEvents: 'none',
  },
  card: {
    background: 'rgba(15,23,42,0.85)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 20,
    padding: '40px 36px',
    width: 380,
    display: 'flex', flexDirection: 'column', gap: 16,
    boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
    position: 'relative', zIndex: 1,
  },
  logoRow: {
    display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center',
  },
  logoIcon: {
    width: 40, height: 40, borderRadius: 10,
    background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
  },
  logoText: {
    fontSize: 22, fontWeight: 700, color: '#f1f5f9',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    textAlign: 'center', color: '#64748b', fontSize: 13,
    marginTop: -8,
  },
  divider: {
    height: 1, background: 'rgba(255,255,255,0.06)', margin: '4px 0',
  },
  fieldGroup: {
    display: 'flex', flexDirection: 'column', gap: 6,
  },
  label: {
    fontSize: 12, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.5px', textTransform: 'uppercase',
  },
  optional: {
    fontWeight: 400, color: '#475569', textTransform: 'none', letterSpacing: 0,
  },
  input: {
    background: '#0f172a',
    border: '1px solid #2d3748',
    borderRadius: 10, padding: '10px 14px',
    color: '#f1f5f9', fontSize: 14, outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  },
  btnPrimary: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    background: 'linear-gradient(135deg,#2563eb,#4f46e5)',
    color: '#fff', border: 'none', borderRadius: 10,
    padding: '11px 0', fontWeight: 600, fontSize: 14,
    cursor: 'pointer', transition: 'background 0.2s',
    marginTop: 4,
    boxShadow: '0 4px 15px rgba(79,70,229,0.35)',
  },
  btnSecondary: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    background: 'transparent',
    color: '#94a3b8', border: '1px solid #1e293b', borderRadius: 10,
    padding: '11px 0', fontWeight: 600, fontSize: 14,
    cursor: 'pointer', transition: 'background 0.2s',
  },
}
