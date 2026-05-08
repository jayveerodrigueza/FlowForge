#!/usr/bin/env node

/**
 * Webhook tunnel setup script
 * Creates a local webhook endpoint for testing
 */

import http from 'http'
import { parse } from 'url'

const PORT = parseInt(process.env.WEBHOOK_PORT || '7000', 10)
const HOST = process.env.WEBHOOK_HOST || 'localhost'

const server = http.createServer((req, res) => {
  const parsedUrl = parse(req.url, true)
  const pathname = parsedUrl.pathname
  const query = parsedUrl.query

  console.log(`\n📨 Webhook received`)
  console.log(`Method: ${req.method}`)
  console.log(`Path: ${pathname}`)
  console.log(`Query:`, query)
  console.log(`Headers:`, req.headers)

  let body = ''
  req.on('data', (chunk) => {
    body += chunk.toString()
  })

  req.on('end', () => {
    if (body) {
      try {
        const parsed = JSON.parse(body)
        console.log(`Body:`, JSON.stringify(parsed, null, 2))
      } catch (e) {
        console.log(`Body (raw):`, body)
      }
    }

    // Respond with 200 OK
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ success: true, message: 'Webhook received' }))
  })
})

server.listen(PORT, HOST, () => {
  console.log(`✅ Webhook listener running at http://${HOST}:${PORT}`)
  console.log(`Send POST requests to: http://${HOST}:${PORT}/webhook`)
  console.log(`\nPress Ctrl+C to stop\n`)
})

process.on('SIGINT', () => {
  console.log('\n\n🛑 Webhook listener stopped')
  process.exit(0)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`)
  } else {
    console.error('Server error:', error)
  }
  process.exit(1)
})
