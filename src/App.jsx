import { useState } from 'react'
import JoinRoom from './components/JoinRoom'
import Editor from './components/Editor'

export default function App() {
  const [roomId, setRoomId] = useState(null)
  const [userName, setUserName] = useState(null)

  const handleJoin = (room, name) => {
    setRoomId(room)
    setUserName(name)
  }

  return roomId ? <Editor roomId={roomId} userName={userName} /> : <JoinRoom onJoin={handleJoin} />
}
