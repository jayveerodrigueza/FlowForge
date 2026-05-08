# FlowForge - Local Development Environment Guide

> **API Testing & Webhook Platform for Modern Development**

A complete, production-ready local development environment with Next.js frontend, Fastify backend, background workers, and local Supabase setup.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Services & Ports](#services--ports)
- [Installation](#installation)
- [Development](#development)
- [Debugging](#debugging)
- [Testing](#testing)
- [Database](#database)
- [Docker](#docker)
- [Troubleshooting](#troubleshooting)
- [VS Code Setup](#vs-code-setup)

## ✅ Prerequisites

### System Requirements

- **OS**: Windows 10/11, macOS 11+, or Linux
- **RAM**: Minimum 8GB (16GB recommended)
- **Disk**: 20GB free space

### Required Tools

#### 1. **Node.js** (v18.17.0 or higher)

```powershell
# Windows - Using Winget
winget install OpenJS.NodeJS

# macOS - Using Homebrew
brew install node

# Linux - Using apt (Ubuntu/Debian)
sudo apt-get install nodejs npm
```

Verify installation:
```bash
node --version  # Should be v18+
npm --version
```

#### 2. **pnpm** (v8.0.0 or higher)

```bash
npm install -g pnpm@latest
```

Verify installation:
```bash
pnpm --version
```

#### 3. **Docker Desktop**

- **Windows**: [Docker Desktop for Windows](https://docs.docker.com/desktop/install/windows-install/)
- **macOS**: [Docker Desktop for Mac](https://docs.docker.com/desktop/install/mac-install/)
- **Linux**: [Docker Install Guide](https://docs.docker.com/engine/install/)

Verify installation:
```bash
docker --version
docker compose --version
```

#### 4. **Supabase CLI**

```bash
npm install -g supabase
```

Verify installation:
```bash
supabase --version
```

### Optional but Recommended

- **Git** - For version control
- **VS Code** - Recommended editor
- **Thunder Client** - For API testing (VS Code extension)
- **GitLens** - For Git visualization (VS Code extension)

## 🚀 Quick Start

### 1. Clone & Install (Windows PowerShell)

```powershell
# Navigate to project directory
cd FlowForge-main

# Run setup script
.\scripts\setup.ps1

# Or for macOS/Linux
./scripts/setup.sh
```

### 2. Start Services

```bash
# Start all services (frontend, backend, workers)
pnpm dev

# Or start individual services in separate terminals:
pnpm dev:web      # Frontend on http://localhost:3000
pnpm dev:api      # Backend on http://localhost:5000
pnpm dev:workers  # Workers
```

### 3. Start Docker Services

```bash
# Start PostgreSQL and Redis containers
docker compose up -d

# View logs
docker compose logs -f

# Stop services
docker compose down
```

### 4. Initialize Supabase

```bash
# Start local Supabase
supabase start

# Stop Supabase
supabase stop

# Reset database
supabase db reset
```

### ✨ Done!

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Supabase Studio**: http://localhost:54323
- **API Docs**: http://localhost:5000/docs

---

## 📁 Project Structure

```
flowforge/
├── apps/
│   ├── web/                    # Next.js frontend
│   │   ├── src/
│   │   ├── public/
│   │   ├── next.config.mjs
│   │   ├── tsconfig.json
│   │   └── package.json
│   ├── api/                    # Fastify backend
│   │   ├── src/
│   │   │   ├── index.ts        # Server entry point
│   │   │   ├── types/
│   │   │   ├── routes/
│   │   │   └── seeds/
│   │   ├── tsconfig.json
│   │   └── package.json
│   └── workers/                # Background workers
│       ├── src/
│       ├── tsconfig.json
│       └── package.json
├── packages/
│   ├── ui/                     # Shared UI components
│   ├── types/                  # TypeScript types
│   ├── utils/                  # Utility functions
│   └── validators/             # Data validators
├── supabase/
│   ├── migrations/             # Database migrations
│   ├── seeds/                  # Database seeds
│   └── config.toml
├── docker/
│   ├── Dockerfile.web
│   ├── Dockerfile.api
│   └── Dockerfile.workers
├── scripts/
│   ├── setup.ps1               # Windows setup
│   ├── setup.sh                # Unix setup
│   ├── setup.mjs               # Node setup
│   ├── dev.mjs                 # Development orchestrator
│   └── webhook-tunnel.mjs      # Webhook testing
├── .vscode/
│   ├── settings.json
│   ├── extensions.json
│   └── launch.json
├── .env.example                # Environment template
├── .env.local                  # Development environment
├── docker-compose.yml
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

## 🌐 Services & Ports

| Service | Port | URL | Purpose |
|---------|------|-----|---------|
| Frontend (Next.js) | 3000 | http://localhost:3000 | Web UI |
| Backend (Fastify) | 5000 | http://localhost:5000 | REST API |
| Supabase API | 54321 | http://127.0.0.1:54321 | PostgreSQL API |
| Supabase Studio | 54323 | http://localhost:54323 | Database UI |
| PostgreSQL | 5432 | localhost:5432 | Database |
| Redis | 6379 | localhost:6379 | Cache & Queues |
| Realtime (WebSocket) | 54324 | localhost:54324 | Real-time Updates |
| Webhook Tunnel | 7000+ | http://localhost:7000+ | Webhook Testing |

## 💻 Installation

### Step 1: Environment Setup

```powershell
# Windows
.\scripts\setup.ps1

# macOS/Linux
./scripts/setup.sh

# Manual setup
pnpm install
```

### Step 2: Environment Variables

The setup script automatically creates `.env.local`. Edit if needed:

```bash
# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<from-supabase>

# Backend
PORT=5000
NODE_ENV=development
JWT_SECRET=dev-secret-key

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/flowforge
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_SERVICE_ROLE_KEY=<from-supabase>

# Redis
REDIS_URL=redis://localhost:6379
```

### Step 3: Initialize Database

```bash
# Start Docker services
docker compose up -d

# Start Supabase
supabase start

# Run migrations
supabase migrations list

# Seed data (optional)
pnpm db:seed
```

### Step 4: Verify Installation

```bash
# Check all services
pnpm dev

# In another terminal, test API
curl http://localhost:5000/health
# Expected: {"status":"ok","timestamp":"2026-05-08T..."}
```

## 🔧 Development

### Starting Services

#### Option 1: All Services Together

```bash
pnpm dev
```

This starts:
- Frontend dev server (port 3000)
- Backend API (port 5000)
- Background workers
- All with hot-reload enabled

#### Option 2: Individual Services

**Terminal 1 - Frontend:**
```bash
pnpm dev:web
# Access: http://localhost:3000
```

**Terminal 2 - Backend:**
```bash
pnpm dev:api
# Access: http://localhost:5000
# Docs: http://localhost:5000/docs
```

**Terminal 3 - Workers:**
```bash
pnpm dev:workers
```

**Terminal 4 - Docker Services:**
```bash
docker compose up -d
```

**Terminal 5 - Supabase:**
```bash
supabase start
```

### Development Workflow

#### Code Changes & Hot Reload

- **Frontend**: Next.js Fast Refresh auto-updates on save
- **Backend**: tsx watch auto-restarts on changes
- **Workers**: Auto-restart on file changes

No need to manually restart services!

#### Running Linting & Formatting

```bash
# Lint all packages
pnpm lint

# Format all code
pnpm format

# Type checking
pnpm type-check
```

#### Database Changes

```bash
# Create new migration
supabase migration new <migration_name>

# Edit: supabase/migrations/<timestamp>_<name>.sql

# Apply migrations
supabase db reset
```

## 🐛 Debugging

### VS Code Debugging

1. **Install Extensions** (from `.vscode/extensions.json`)
   - Go to: View → Extensions
   - Install all recommended extensions

2. **Start Debug Session**
   - Press `F5` or go to Run → Start Debugging
   - Select configuration:
     - `Debug Frontend` - Debug Next.js
     - `Debug Backend` - Debug Fastify API
     - `Debug Workers` - Debug background workers
     - `Debug All Services` - Debug everything

3. **Set Breakpoints**
   - Click on line number in editor
   - F9 to toggle breakpoint
   - Debugger pauses on breakpoint

4. **Debug Controls**
   - F10 - Step over
   - F11 - Step into
   - Shift+F11 - Step out
   - F5 - Continue

### Console Logging

#### Frontend
```typescript
console.log('Debug message')
console.error('Error message')
```

#### Backend
```typescript
import pino from 'pino'

const logger = pino()
logger.info('Log message')
logger.error('Error:', error)
```

### Network Debugging

**Thunder Client Extension:**
```
1. Open Thunder Client in VS Code
2. Create new request
3. Test API endpoints
4. View request/response details
```

**Chrome DevTools:**
```
1. Open http://localhost:3000
2. Press F12 for DevTools
3. Network tab to inspect API calls
4. Console tab for JavaScript errors
```

## ✅ Testing

### Run Tests

```bash
# All tests
pnpm test

# Watch mode
pnpm test --watch

# Coverage report
pnpm test --coverage

# E2E tests (frontend)
pnpm test:e2e
```

### Write Tests

**Frontend Test** (`apps/web/src/components/__tests__/Button.test.tsx`):
```typescript
import { render, screen } from '@testing-library/react'
import Button from '../Button'

describe('Button', () => {
  it('renders button text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
```

**Backend Test** (`apps/api/src/__tests__/health.test.ts`):
```typescript
import { test } from 'vitest'
import { build } from '../app'

test('health endpoint', async () => {
  const app = await build()
  const res = await app.inject({ method: 'GET', url: '/health' })
  expect(res.statusCode).toBe(200)
})
```

## 🗄️ Database

### Supabase Local Setup

```bash
# Start Supabase
supabase start

# View connection info
# Output shows:
# - API: http://127.0.0.1:54321
# - Studio: http://localhost:54323
# - anon key
# - service_role key

# Access Studio
# http://localhost:54323

# Stop Supabase
supabase stop
```

### Database Operations

```bash
# View migrations
supabase migration list

# Create migration
supabase migration new add_users_table
# Edit: supabase/migrations/<timestamp>_add_users_table.sql
# Apply: supabase db reset

# Reset database
supabase db reset

# Seed database
supabase seed run

# Export schema
supabase db pull
```

### Database Schema

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  full_name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Workspaces
CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- API Collections
CREATE TABLE api_collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id),
  name TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Webhooks
CREATE TABLE webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id),
  url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### RLS Policies

Row-Level Security is enabled for all tables. Users can only access their own workspaces and data.

## 🐳 Docker

### Start Services

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f

# Specific service logs
docker compose logs -f redis
docker compose logs -f postgres

# Stop services
docker compose down

# Stop and remove volumes
docker compose down -v
```

### Available Services

```yaml
postgres:
  port: 5432
  user: postgres
  password: postgres
  database: flowforge

redis:
  port: 6379
  persistence: enabled

workers:
  depends_on: redis, postgres
  auto-restart: enabled
```

### Building Docker Images

```bash
# Build web image
docker build -f docker/Dockerfile.web -t flowforge-web .

# Build API image
docker build -f docker/Dockerfile.api -t flowforge-api .

# Build workers image
docker build -f docker/Dockerfile.workers -t flowforge-workers .

# Run image
docker run -p 3000:3000 flowforge-web
```

## 🔍 Troubleshooting

### Port Already in Use

```powershell
# Find process using port 3000
Get-NetTCPConnection -LocalPort 3000 | Select-Object -Property ProcessId

# Kill process
Stop-Process -Id <ProcessId> -Force

# Or change port
$env:PORT=3001
pnpm dev:web
```

### Dependencies Not Installing

```bash
# Clear cache and reinstall
pnpm store prune
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Supabase Connection Issues

```bash
# Check Supabase status
supabase status

# Restart Supabase
supabase stop
supabase start

# Reset everything
supabase stop
supabase start --force-db
```

### Docker Issues

```bash
# Check Docker status
docker ps -a

# Restart Docker daemon
docker restart

# Remove all containers
docker compose down -v

# Rebuild and start
docker compose up -d --build
```

### Hot Reload Not Working

```bash
# Frontend
# Make sure Next.js dev server is running
pnpm dev:web

# Backend
# Ensure tsx watch is monitoring files
pnpm dev:api --watch

# Clear Next.js cache
rm -rf apps/web/.next
```

### API Connection Errors

```bash
# Check if backend is running
curl http://localhost:5000/health

# Check environment variables
cat .env.local

# View backend logs
pnpm dev:api
```

## 🎨 VS Code Setup

### Installation

1. **Install VS Code**
   - Download from [https://code.visualstudio.com](https://code.visualstudio.com)

2. **Open FlowForge Folder**
   - File → Open Folder → Select FlowForge directory

3. **Install Extensions**
   - A popup appears recommending extensions
   - Click "Install All"
   - Or: Ctrl+Shift+X, search each extension

### Recommended Extensions

| Extension | ID | Purpose |
|-----------|-----|---------|
| ESLint | dbaeumer.vscode-eslint | Linting |
| Prettier | esbenp.prettier-vscode | Code formatting |
| Tailwind CSS IntelliSense | bradlc.vscode-tailwindcss | CSS utilities |
| Prisma | prisma.prisma | Database ORM |
| Docker | ms-docker.docker | Container management |
| Thunder Client | humao.rest-client | API testing |
| GitLens | eamodio.gitlens | Git visualization |
| ES7+ React Snippets | dsznajder.es7-react-js-snippets | React shortcuts |
| GitHub Copilot | GitHub.Copilot | AI code assistant |

### Settings

Settings are pre-configured in `.vscode/settings.json`:

- ✅ Format on save (Prettier)
- ✅ Auto imports
- ✅ Tailwind CSS support
- ✅ TypeScript strict mode
- ✅ ESLint auto-fix

### Keyboard Shortcuts

```
Ctrl+Shift+P   - Command palette
F5             - Start debugging
Ctrl+K Ctrl+F  - Format document
Ctrl+;         - Toggle comment
Alt+Shift+F    - Format selection
F2             - Rename symbol
Ctrl+H         - Find and replace
```

## 📚 Additional Resources

### API Documentation

- **OpenAPI Docs**: http://localhost:5000/docs
- **REST API**: http://localhost:5000

### Database Documentation

- **Supabase**: http://localhost:54323
- **PostgreSQL**: Included in docker-compose

### Framework Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Fastify Docs](https://www.fastify.io/docs/)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [TailwindCSS Guide](https://tailwindcss.com/docs)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## 📞 Getting Help

### Common Issues

1. **Ports in use** → See [Port Already in Use](#port-already-in-use)
2. **Dependencies fail** → See [Dependencies Not Installing](#dependencies-not-installing)
3. **Supabase issues** → See [Supabase Connection Issues](#supabase-connection-issues)
4. **Docker problems** → See [Docker Issues](#docker-issues)

### Additional Support

- Check logs: `docker compose logs`
- Run setup again: `.\scripts\setup.ps1`
- Reset everything: `pnpm clean && docker compose down -v`

---

## 📝 License

MIT License - See LICENSE file for details

## 🎯 Next Steps

1. ✅ Run setup script
2. ✅ Start development servers
3. ✅ Open http://localhost:3000
4. ✅ Read API docs at http://localhost:5000/docs
5. ✅ Start building!

**Happy coding! 🚀**
