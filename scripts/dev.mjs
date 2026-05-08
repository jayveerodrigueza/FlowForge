#!/usr/bin/env node

/**
 * Development server orchestrator
 * Starts all services with proper error handling
 */

import { spawn } from 'child_process'
import path from 'path'

const projectRoot = process.cwd()
const isDev = process.env.NODE_ENV !== 'production'

const services = [
  {
    name: 'Frontend',
    command: 'pnpm',
    args: ['--filter', '@flowforge/web', 'dev'],
    color: 'cyan',
  },
  {
    name: 'Backend',
    command: 'pnpm',
    args: ['--filter', '@flowforge/api', 'dev'],
    color: 'green',
  },
  {
    name: 'Workers',
    command: 'pnpm',
    args: ['--filter', '@flowforge/workers', 'dev'],
    color: 'yellow',
  },
]

const colors = {
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  reset: '\x1b[0m',
}

function startService(service) {
  return new Promise((resolve, reject) => {
    const color = colors[service.color] || colors.reset
    const prefix = `[${color}${service.name}${colors.reset}]`

    const child = spawn(service.command, service.args, {
      cwd: projectRoot,
      stdio: ['inherit', 'pipe', 'pipe'],
    })

    child.stdout.on('data', (data) => {
      console.log(`${prefix} ${data.toString().trim()}`)
    })

    child.stderr.on('data', (data) => {
      console.error(`${prefix} ${colors.red}${data.toString().trim()}${colors.reset}`)
    })

    child.on('error', (error) => {
      console.error(`${prefix} ${colors.red}Error: ${error.message}${colors.reset}`)
      reject(error)
    })

    child.on('exit', (code) => {
      if (code !== 0) {
        console.error(
          `${prefix} ${colors.red}Exited with code ${code}${colors.reset}`
        )
      }
    })
  })
}

async function main() {
  console.log('\n🚀 Starting FlowForge services...\n')

  const promises = services.map((service) => {
    console.log(`Starting ${service.name}...`)
    return startService(service).catch((error) => {
      console.error(`Failed to start ${service.name}:`, error.message)
    })
  })

  await Promise.all(promises)
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n🛑 Shutting down services...')
  process.exit(0)
})

main()
