import { useEffect, useRef, useState } from 'react'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import { MonacoBinding } from 'y-monaco'
import { randomColor } from '../utils/userUtils'

export default function useCollaboration(roomId, editorRef, editorReady, userName) {
  const providerRef = useRef(null)
  const docRef = useRef(null)
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('connecting')
  const userMeta = useRef({ name: userName, color: randomColor() })
  const decorationsRef = useRef([])

  useEffect(() => {
    if (!roomId || !editorReady || !editorRef.current) return

    const doc = new Y.Doc()
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:1234'
    const provider = new WebsocketProvider(wsUrl, roomId, doc)
    const yText = doc.getText('monaco')
    const editor = editorRef.current

    docRef.current = doc
    providerRef.current = provider

    const { name, color } = userMeta.current
    provider.awareness.setLocalStateField('user', { name, color })

    const model = editor.getModel()
    new MonacoBinding(yText, model, new Set([editor]), provider.awareness)

    // Share cursor position with other users
    editor.onDidChangeCursorPosition(e => {
      provider.awareness.setLocalStateField('cursor', {
        line: e.position.lineNumber,
        col: e.position.column,
      })
    })

    // Broadcast typing state — only for LOCAL changes, not remote Yjs syncs
    let typingTimer = null
    yText.observe(event => {
      if (!event.transaction.local) return
      provider.awareness.setLocalStateField('typing', true)
      clearTimeout(typingTimer)
      typingTimer = setTimeout(() => {
        provider.awareness.setLocalStateField('typing', false)
      }, 1500)
    })

    // Render remote cursors as Monaco decorations with name label
    const renderCursors = () => {
      const statesMap = provider.awareness.getStates()
      const myClientId = provider.awareness.clientID
      const newDecorations = []

      statesMap.forEach((state, clientId) => {
        if (clientId === myClientId || !state.user || !state.cursor) return
        const { name, color } = state.user
        const { line, col } = state.cursor

        // Inject per-user CSS for cursor + label
        const styleId = `cursor-style-${clientId}`
        let styleEl = document.getElementById(styleId)
        if (!styleEl) {
          styleEl = document.createElement('style')
          styleEl.id = styleId
          document.head.appendChild(styleEl)
        }
        const isTyping = !!state.typing
        styleEl.textContent = `
          @keyframes blink-${clientId} {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
          .cursor-${clientId} {
            border-left: 2px solid ${color};
            margin-left: -1px;
          }
          .cursor-label-${clientId}::before {
            content: '${name}';
            background: ${color};
            color: #fff;
            font-size: 11px;
            font-weight: 700;
            padding: 1px 6px;
            border-radius: 3px 3px 3px 0;
            position: absolute;
            top: -20px;
            left: -1px;
            white-space: nowrap;
            pointer-events: none;
            z-index: 9999;
            line-height: 16px;
            animation: ${isTyping ? `blink-${clientId} 0.6s step-start infinite` : 'none'};
          }
        `

        newDecorations.push({
          range: new window.monaco.Range(line, col, line, col),
          options: {
            className: `cursor-${clientId}`,
            beforeContentClassName: `cursor-label-${clientId}`,
          },
        })
      })

      decorationsRef.current = editor.deltaDecorations(
        decorationsRef.current,
        newDecorations
      )
    }

    // Track per-user online status
    const updateUsers = () => {
      const statesMap = provider.awareness.getStates()
      const onlineClientIds = new Set(statesMap.keys())

      setUsers(prev => {
        const updated = [...statesMap.entries()]
          .filter(([, s]) => s.user)
          .map(([clientId, s]) => ({ ...s.user, clientId, online: true }))

        prev.forEach(u => {
          if (!onlineClientIds.has(u.clientId)) {
            updated.push({ ...u, online: false })
          }
        })

        return updated
      })

      renderCursors()
    }

    provider.on('status', ({ status }) => setStatus(status))
    provider.awareness.on('change', updateUsers)
    updateUsers()

    return () => {
      clearTimeout(typingTimer)
      provider.awareness.off('change', updateUsers)
      provider.destroy()
      doc.destroy()
    }
  }, [roomId, editorReady])

  return { users, status, userMeta: userMeta.current }
}
