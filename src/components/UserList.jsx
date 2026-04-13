import { useState } from 'react'

export default function UserList({ users, roomId }) {
  const [copied, setCopied] = useState(false)

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={styles.bar}>
      {/* Left: Logo + Room */}
      <div style={styles.left}>
        <div style={styles.logoIcon}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#60a5fa"/>
          </svg>
        </div>
        <span style={styles.appName}>CodeSync</span>
        <div style={styles.sep} />
        <span style={styles.roomLabel}>Room</span>
        <span style={styles.roomId}>{roomId}</span>
        <button style={styles.copyBtn} onClick={copyRoomId}>
          {copied
            ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            : <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          }
          <span style={{ color: copied ? '#34d399' : '#64748b', fontSize: 11 }}>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>

      {/* Right: Users */}
      <div style={styles.right}>
        <span style={styles.onlineLabel}>
          <span style={styles.onlineDot} />
          {users.length} online
        </span>
        <div style={styles.avatarRow}>
          {users.map((user, i) => (
            <div key={i} style={{ ...styles.avatar, background: user.color + '22', border: `1.5px solid ${user.color}`, zIndex: users.length - i }} title={user.name}>
              <span style={{ ...styles.avatarDot, background: user.color }} />
              <span style={styles.avatarName}>{user.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const styles = {
  bar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 16px', height: 48,
    background: '#0d1117',
    borderBottom: '1px solid #1e2d3d',
    flexShrink: 0,
  },
  left: {
    display: 'flex', alignItems: 'center', gap: 8,
  },
  logoIcon: {
    width: 26, height: 26, borderRadius: 6,
    background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  appName: {
    color: '#e2e8f0', fontWeight: 700, fontSize: 14, letterSpacing: '-0.3px',
  },
  sep: {
    width: 1, height: 16, background: '#1e2d3d', margin: '0 4px',
  },
  roomLabel: {
    color: '#475569', fontSize: 12, fontWeight: 500,
  },
  roomId: {
    color: '#93c5fd', fontFamily: 'monospace', fontSize: 13, fontWeight: 600,
    background: 'rgba(96,165,250,0.08)', padding: '2px 8px', borderRadius: 6,
    border: '1px solid rgba(96,165,250,0.15)',
  },
  copyBtn: {
    display: 'flex', alignItems: 'center', gap: 4,
    background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px 6px',
    borderRadius: 6,
  },
  right: {
    display: 'flex', alignItems: 'center', gap: 12,
  },
  onlineLabel: {
    display: 'flex', alignItems: 'center', gap: 5,
    color: '#475569', fontSize: 12,
  },
  onlineDot: {
    width: 7, height: 7, borderRadius: '50%',
    background: '#34d399',
    boxShadow: '0 0 6px #34d399',
  },
  avatarRow: {
    display: 'flex', alignItems: 'center',
  },
  avatar: {
    display: 'flex', alignItems: 'center', gap: 5,
    padding: '3px 10px 3px 6px', borderRadius: 20,
    marginLeft: -4, cursor: 'default',
  },
  avatarDot: {
    width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
  },
  avatarName: {
    color: '#e2e8f0', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap',
  },
}
