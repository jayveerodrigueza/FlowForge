# Architecture Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js)                          │
│                    http://localhost:3000                        │
│  - React Components, TypeScript, TailwindCSS, ShadcnUI          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    HTTP/REST Requests
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Backend API (Fastify)                         │
│                    http://localhost:5000                        │
│  - TypeScript, JWT Auth, Request Validation, Error Handling    │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    SQL Queries / Webhooks
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
    ┌────────────┐    ┌──────────────┐    ┌────────────┐
    │ PostgreSQL │    │    Redis     │    │  Webhooks  │
    │  (Supabase)│    │   (Queues)   │    │  (External)│
    └────────────┘    └──────────────┘    └────────────┘
                             │
                             ▼
                ┌──────────────────────────┐
                │  Background Workers      │
                │  http://localhost:5000+  │
                │  - Job Processing        │
                │  - Email, Webhooks       │
                └──────────────────────────┘
```

## Technology Stack

### Frontend (`apps/web`)
- **Framework**: Next.js 14+ with TypeScript
- **Styling**: TailwindCSS + PostCSS
- **Component Library**: shadcn/ui
- **State Management**: Zustand, React Query
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Testing**: Vitest + Playwright

### Backend (`apps/api`)
- **Runtime**: Node.js 18+
- **Framework**: Fastify 4+
- **Language**: TypeScript 5+
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: JWT with @fastify/jwt
- **Validation**: Joi / Zod
- **Logging**: Pino with pretty-printing
- **Testing**: Vitest + Supertest

### Workers (`apps/workers`)
- **Runtime**: Node.js 18+
- **Queue System**: Bull + Redis
- **Database**: PostgreSQL (via Supabase)
- **Logging**: Pino
- **Supported Jobs**:
  - Webhook delivery & retries
  - Email sending
  - Background processing
  - Job scheduling

### Database (`supabase`)
- **Engine**: PostgreSQL 15+
- **ORM**: Direct SQL (migrations)
- **Authentication**: Supabase Auth
- **Realtime**: Supabase Realtime
- **Security**: Row-Level Security (RLS)

### Shared Packages
- `@flowforge/types` - TypeScript type definitions
- `@flowforge/ui` - Reusable React components
- `@flowforge/utils` - Utility functions
- `@flowforge/validators` - Data validation schemas

## Service Communication

### Frontend → Backend
- **Protocol**: REST API over HTTP
- **Authentication**: JWT in Authorization header
- **Request Format**: JSON
- **Base URL**: Configurable via `NEXT_PUBLIC_API_URL`

### Backend → Database
- **Protocol**: SQL via Supabase client
- **Connection**: Connection pooling
- **Transactions**: Supported for multi-step operations

### Backend → Redis
- **Protocol**: Redis protocol
- **Purpose**: Job queues, caching, sessions
- **TTL**: Configurable per key

### Backend → Webhooks
- **Protocol**: HTTP POST
- **Payload**: JSON
- **Retries**: 3 attempts with exponential backoff
- **Timeout**: 30 seconds

### Workers → Backend
- **Protocol**: Job queue (Bull)
- **Communication**: Via Redis
- **Heartbeat**: Regular health checks

## Data Flow

### User Authentication
```
1. User submits credentials (frontend)
2. Frontend calls POST /auth/login (backend)
3. Backend validates credentials via Supabase Auth
4. Backend returns JWT token + user data
5. Frontend stores token (localStorage)
6. Frontend includes token in subsequent requests
```

### API Request
```
1. Frontend sends GET /api/collections
2. Includes Authorization header with JWT
3. Backend validates token
4. Backend queries PostgreSQL
5. Backend filters by user (RLS)
6. Backend returns data
7. Frontend receives and caches (React Query)
```

### Webhook Processing
```
1. External service sends POST /webhooks/{id}
2. Backend validates signature
3. Backend enqueues job (Redis/Bull)
4. Worker picks up job
5. Worker delivers webhook payload
6. Worker retries on failure
7. Worker updates event status
```

## Security

### Authentication
- **JWT-based**: Tokens expire after 24 hours
- **Refresh**: Auto-refresh via Supabase
- **Storage**: Secure HTTP-only cookies (recommended)

### Authorization
- **RLS Policies**: Database-level access control
- **Workspace Isolation**: Users access only their workspaces
- **Role-Based**: Admin, Editor, Viewer roles

### Data Protection
- **HTTPS**: Required in production
- **CORS**: Configurable for development
- **Request Validation**: All endpoints validate input
- **Secrets**: Environment variables, no hardcoding

### API Security
- **Rate Limiting**: 100 req/min per IP (configurable)
- **Helmet**: Security headers
- **CSRF Protection**: For state-changing operations
- **SQL Injection**: Prepared statements (via Supabase)

## Deployment Considerations

### Development vs. Production

**Development:**
- Hot reload enabled
- Detailed logging
- Mock/test data
- No CORS restrictions

**Production:**
- Build optimizations
- Minimal logging (security)
- Real data only
- CORS restricted to domains
- HTTPS enforced
- Rate limiting strict

### Scaling

#### Horizontal Scaling
- Stateless backend (no session affinity needed)
- Load balancer (NGINX, AWS ALB)
- Multiple API instances
- Redis cluster for queue distribution

#### Vertical Scaling
- Increase Node.js heap size
- PostgreSQL connection pooling
- Redis persistence enabled
- Database indexes optimized

### Monitoring
- Application logs (Pino)
- Database slow queries
- Redis memory usage
- Webhook delivery success rate
- Error tracking (Sentry, etc.)

---

## File Organization

### Backend Structure
```
apps/api/src/
├── index.ts              # Server entry
├── types/
│   └── index.ts          # Type definitions
├── routes/
│   ├── auth.ts           # Auth routes
│   ├── collections.ts    # Collection routes
│   └── webhooks.ts       # Webhook routes
├── middleware/
│   ├── auth.ts           # JWT verification
│   └── errors.ts         # Error handling
├── services/
│   ├── authService.ts    # Business logic
│   ├── collectionService.ts
│   └── webhookService.ts
├── utils/
│   └── helpers.ts        # Utilities
└── seeds/
    └── seed.ts           # Database seeding
```

### Frontend Structure
```
apps/web/src/
├── app/                  # Next.js app directory
├── components/           # React components
├── lib/
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Utilities
├── hooks/                # Custom React hooks
├── types/                # TypeScript types
└── styles/               # Global styles
```

---

For architectural decisions and rationale, see ARCHITECTURE_DECISIONS.md
