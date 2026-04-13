import { useRef, useState } from 'react'
import MonacoEditor from '@monaco-editor/react'
import useCollaboration from '../hooks/useCollaboration'

const LANGUAGES = ['javascript', 'python', 'typescript', 'html', 'css', 'json']
const LANG_ICONS = { javascript: '🟨', python: '🐍', typescript: '🔷', html: '🟧', css: '🎨', json: '📋' }

export default function Editor({ roomId, userName }) {
  const editorRef = useRef(null)
  const [language, setLanguage] = useState('javascript')
  const [editorReady, setEditorReady] = useState(false)
  const [copied, setCopied] = useState(false)
  const { users, status } = useCollaboration(roomId, editorRef, editorReady, userName)

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={s.root}>

      {/* ── LEFT SIDEBAR ── */}
      <div style={s.sidebar}>
        {/* Sidebar Header */}
        <div style={s.sidebarHeader}>
          <div style={s.logoIcon}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#60a5fa"/>
            </svg>
          </div>
          <span style={s.logoText}>CodeSync</span>
        </div>

        {/* Room ID */}
        <div style={s.roomBox}>
          <span style={s.roomBoxLabel}>ROOM ID</span>
          <div style={s.roomIdRow}>
            <span style={s.roomIdText}>{roomId}</span>
            <button style={s.copyBtn} onClick={copyRoomId} title="Copy Room ID">
              {copied
                ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                : <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              }
            </button>
          </div>
        </div>

        <div style={s.divider} />

        {/* Users Section */}
        <div style={s.sectionLabel}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          PARTICIPANTS · {users.length}
        </div>

        <div style={s.userList}>
          {users.map((user, i) => (
            <div key={i} style={s.userItem}>
              <div style={{ ...s.avatar, background: user.color }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div style={s.userInfo}>
                <span style={s.userName}>{user.name}</span>
                <span style={s.userStatus}>
                  <span style={{ ...s.onlineDot, background: user.online ? '#34d399' : '#64748b', boxShadow: user.online ? '0 0 5px #34d399' : 'none' }} />
                  <span style={{ color: user.online ? '#34d399' : '#64748b' }}>{user.online ? 'online' : 'offline'}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div style={s.sidebarFooter}>
          <div style={s.footerItem}>
            <span style={{ ...s.onlineDot, background: users.filter(u=>u.online).length ? '#34d399' : '#64748b', boxShadow: users.filter(u=>u.online).length ? '0 0 5px #34d399' : 'none' }} />
            <span style={s.footerText}>{users.filter(u => u.online).length} online · {users.filter(u => !u.online).length} offline</span>
          </div>
        </div>
      </div>

      {/* ── RIGHT: EDITOR AREA ── */}
      <div style={s.editorArea}>

        {/* Top Toolbar */}
        <div style={s.toolbar}>
          <div style={s.toolbarLeft}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            <span style={s.toolbarTitle}>editor</span>
          </div>
          <div style={s.toolbarRight}>
            <span style={s.langLabel}>Language</span>
            <div style={s.selectWrapper}>
              <span style={s.langEmoji}>{LANG_ICONS[language]}</span>
              <select style={s.select} value={language} onChange={e => setLanguage(e.target.value)}>
                {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Monaco Editor */}
        <div style={s.monacoWrap}>
          <MonacoEditor
            height="100%"
            language={language}
            theme="vs-dark"
            onMount={(editor, monaco) => { editorRef.current = editor; window.monaco = monaco; setEditorReady(true) }}
            options={{
              fontSize: 14,
              fontFamily: "'JetBrains Mono','Fira Code','Cascadia Code',monospace",
              fontLigatures: true,
              minimap: { enabled: false },
              automaticLayout: true,
              scrollBeyondLastLine: false,
              lineHeight: 22,
              padding: { top: 16 },
              renderLineHighlight: 'gutter',
              cursorBlinking: 'smooth',
              smoothScrolling: true,
            }}
          />
        </div>

        {/* Status Bar */}
        <div style={s.statusBar}>
          <span style={s.statusItem}>
            <span style={{ ...s.statusDot, background: status === 'connected' ? '#34d399' : status === 'connecting' ? '#fbbf24' : '#f87171', boxShadow: `0 0 5px ${status === 'connected' ? '#34d399' : status === 'connecting' ? '#fbbf24' : '#f87171'}` }} />
            {status === 'connected' ? 'Connected' : status === 'connecting' ? 'Connecting...' : 'Disconnected'}
          </span>
          <span style={s.statusItem}>{language}</span>
          <span style={s.statusItem}>UTF-8</span>
          <span style={s.statusItem}>Spaces: 2</span>
        </div>
      </div>
    </div>
  )
}

const s = {
  root: {
    height: '100vh', display: 'flex', background: '#0d1117', overflow: 'hidden',
  },

  // Sidebar
  sidebar: {
    width: 220, flexShrink: 0,
    background: '#0a0f1a',
    borderRight: '1px solid #1e2d3d',
    display: 'flex', flexDirection: 'column',
  },
  sidebarHeader: {
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '14px 16px',
    borderBottom: '1px solid #1e2d3d',
  },
  logoIcon: {
    width: 28, height: 28, borderRadius: 7,
    background: 'linear-gradient(135deg,#1d4ed8,#4f46e5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 2px 10px rgba(79,70,229,0.4)',
  },
  logoText: {
    color: '#e2e8f0', fontWeight: 700, fontSize: 15, letterSpacing: '-0.3px',
  },
  roomBox: {
    margin: '12px 12px 0',
    background: 'rgba(96,165,250,0.06)',
    border: '1px solid rgba(96,165,250,0.12)',
    borderRadius: 10, padding: '10px 12px',
  },
  roomBoxLabel: {
    color: '#475569', fontSize: 10, fontWeight: 600, letterSpacing: '0.8px',
  },
  roomIdRow: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4,
  },
  roomIdText: {
    color: '#93c5fd', fontFamily: 'monospace', fontSize: 13, fontWeight: 600,
  },
  copyBtn: {
    background: 'transparent', border: 'none', cursor: 'pointer', padding: 2,
    display: 'flex', alignItems: 'center',
  },
  divider: {
    height: 1, background: '#1e2d3d', margin: '14px 0 0',
  },
  sectionLabel: {
    display: 'flex', alignItems: 'center', gap: 6,
    color: '#475569', fontSize: 10, fontWeight: 600, letterSpacing: '0.8px',
    padding: '12px 16px 8px',
  },
  userList: {
    flex: 1, overflowY: 'auto', padding: '4px 8px',
  },
  userItem: {
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '8px 8px', borderRadius: 8,
    marginBottom: 2,
    transition: 'background 0.15s',
  },
  avatar: {
    width: 32, height: 32, borderRadius: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#fff', fontWeight: 700, fontSize: 13, flexShrink: 0,
  },
  userInfo: {
    display: 'flex', flexDirection: 'column', gap: 2,
  },
  userName: {
    color: '#e2e8f0', fontSize: 13, fontWeight: 500,
  },
  userStatus: {
    display: 'flex', alignItems: 'center', gap: 4,
    color: '#475569', fontSize: 11,
  },
  onlineDot: {
    width: 6, height: 6, borderRadius: '50%',
    background: '#34d399', boxShadow: '0 0 5px #34d399', flexShrink: 0,
  },
  sidebarFooter: {
    padding: '12px 16px',
    borderTop: '1px solid #1e2d3d',
  },
  footerItem: {
    display: 'flex', alignItems: 'center', gap: 6,
  },
  footerText: {
    color: '#475569', fontSize: 12,
  },

  // Editor area
  editorArea: {
    flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden',
  },
  toolbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 16px', height: 40,
    background: '#0d1117', borderBottom: '1px solid #1e2d3d', flexShrink: 0,
  },
  toolbarLeft: {
    display: 'flex', alignItems: 'center', gap: 6,
  },
  toolbarTitle: {
    color: '#475569', fontSize: 12, fontFamily: 'monospace',
  },
  toolbarRight: {
    display: 'flex', alignItems: 'center', gap: 8,
  },
  langLabel: {
    color: '#475569', fontSize: 12,
  },
  selectWrapper: {
    display: 'flex', alignItems: 'center', gap: 6,
    background: '#161b22', border: '1px solid #1e2d3d',
    borderRadius: 8, padding: '4px 10px',
  },
  langEmoji: { fontSize: 13 },
  select: {
    background: '#161b22', border: 'none', outline: 'none',
    color: '#e2e8f0', fontSize: 13, fontWeight: 500,
    cursor: 'pointer', fontFamily: 'inherit', colorScheme: 'dark',
  },
  monacoWrap: { flex: 1, overflow: 'hidden' },
  statusBar: {
    display: 'flex', alignItems: 'center', gap: 16,
    padding: '0 16px', height: 26,
    background: '#1d4ed8', flexShrink: 0,
  },
  statusItem: {
    display: 'flex', alignItems: 'center', gap: 5,
    color: 'rgba(255,255,255,0.8)', fontSize: 11,
  },
  statusDot: {
    width: 6, height: 6, borderRadius: '50%',
    background: '#34d399', boxShadow: '0 0 5px #34d399',
  },
}
