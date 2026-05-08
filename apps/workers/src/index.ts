import Redis from 'ioredis'
import { createClient } from '@supabase/supabase-js'
import pino from 'pino'
import Queue from 'bull'

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
    },
  },
})

const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
})

const supabase = createClient(
  process.env.SUPABASE_URL || 'http://127.0.0.1:54321',
  process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  {
    auth: {
      persistSession: false,
    },
  }
)

// Create Bull queues
const webhookQueue = new Queue('webhooks', {
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
  },
})

const emailQueue = new Queue('emails', {
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379'),
  },
})

// Process webhook queue
webhookQueue.process(async (job) => {
  logger.info(`Processing webhook job: ${job.id}`)
  try {
    // Process webhook logic
    logger.info(`Webhook job completed: ${job.id}`)
    return { success: true }
  } catch (error) {
    logger.error(`Webhook job failed: ${job.id}`, error)
    throw error
  }
})

// Process email queue
emailQueue.process(async (job) => {
  logger.info(`Processing email job: ${job.id}`)
  try {
    // Process email logic
    logger.info(`Email job completed: ${job.id}`)
    return { success: true }
  } catch (error) {
    logger.error(`Email job failed: ${job.id}`, error)
    throw error
  }
})

// Health check
redis.on('connect', () => {
  logger.info('Connected to Redis')
})

redis.on('error', (error) => {
  logger.error('Redis connection error:', error)
})

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM signal received: closing HTTP server')
  await redis.quit()
  await webhookQueue.close()
  await emailQueue.close()
  process.exit(0)
})

logger.info('Worker service started')
