#!/usr/bin/env node

/**
 * Setup script for FlowForge development environment
 * Runs on Windows, macOS, and Linux
 */

import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

const projectRoot = process.cwd()

console.log('🚀 FlowForge Development Setup')
console.log('================================\n')

// Check for required tools
console.log('📋 Checking prerequisites...\n')

const checks = [
  {
    name: 'Node.js',
    command: 'node --version',
  },
  {
    name: 'pnpm',
    command: 'pnpm --version',
  },
  {
    name: 'Docker',
    command: 'docker --version',
  },
  {
    name: 'Supabase CLI',
    command: 'supabase --version',
  },
]

let allGood = true

for (const check of checks) {
  try {
    execSync(check.command, { stdio: 'pipe' })
    console.log(`✅ ${check.name}`)
  } catch (error) {
    console.log(`❌ ${check.name} - Not found`)
    allGood = false
  }
}

if (!allGood) {
  console.log('\n⚠️  Please install missing prerequisites')
  console.log('See README.md for installation instructions\n')
  process.exit(1)
}

// Copy env files
console.log('\n📝 Setting up environment files...\n')

const envFiles = ['.env.local', '.env.development']

for (const envFile of envFiles) {
  const examplePath = path.join(projectRoot, '.env.example')
  const targetPath = path.join(projectRoot, envFile)

  if (!fs.existsSync(targetPath)) {
    fs.copyFileSync(examplePath, targetPath)
    console.log(`✅ Created ${envFile}`)
  } else {
    console.log(`✅ ${envFile} already exists`)
  }
}

// Install dependencies
console.log('\n📦 Installing dependencies...\n')

try {
  execSync('pnpm install', { cwd: projectRoot, stdio: 'inherit' })
  console.log('\n✅ Dependencies installed')
} catch (error) {
  console.log('\n❌ Failed to install dependencies')
  process.exit(1)
}

// Setup Supabase
console.log('\n🗄️  Setting up Supabase...\n')

try {
  execSync('supabase init --from-scratch', { cwd: projectRoot, stdio: 'inherit' })
  console.log('✅ Supabase initialized')
} catch (error) {
  console.log('⚠️  Supabase setup skipped (may already be initialized)')
}

console.log('\n✨ Setup complete!\n')
console.log('To start development, run:')
console.log('  pnpm dev\n')
console.log('To start individual services:')
console.log('  pnpm dev:web      - Frontend')
console.log('  pnpm dev:api      - Backend')
console.log('  pnpm dev:workers  - Workers\n')
console.log('To start Docker services:')
console.log('  docker compose up -d\n')
