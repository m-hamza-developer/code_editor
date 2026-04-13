import http from 'http'
import express from 'express'
import { WebSocketServer } from 'ws'
import { setupWSConnection } from 'y-websocket/bin/utils'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 1234

const app = express()

// Serve frontend build
app.use(express.static(join(__dirname, '../dist')))
app.get('/{*splat}', (req, res) => {
  res.sendFile(join(__dirname, '../dist/index.html'))
})

const server = http.createServer(app)
const wss = new WebSocketServer({ server })

wss.on('connection', (ws, req) => {
  setupWSConnection(ws, req)
})

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
