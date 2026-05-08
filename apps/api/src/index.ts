import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import jwt from '@fastify/jwt'

const fastify = Fastify({
  logger: {
    level: process.env.LOG_LEVEL || 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
      },
    },
  },
})

// Register plugins
await fastify.register(helmet)
await fastify.register(cors, {
  origin: [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ],
  credentials: true,
})

await fastify.register(jwt, {
  secret: process.env.JWT_SECRET || 'dev-secret-key',
})

// Health check endpoint
fastify.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

// API docs endpoint
fastify.get('/docs', async (request, reply) => {
  return {
    name: 'FlowForge API',
    version: '1.0.0',
    description: 'API Testing & Webhook Platform',
    baseUrl: 'http://localhost:5000',
    endpoints: {
      health: 'GET /health',
      docs: 'GET /docs',
    },
  }
})

// Start server
const PORT = parseInt(process.env.PORT || '5000', 10)
const HOST = process.env.HOST || '127.0.0.1'

try {
  await fastify.listen({ port: PORT, host: HOST })
  fastify.log.info(`Server listening at http://${HOST}:${PORT}`)
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}
