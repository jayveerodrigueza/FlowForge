# Development Guidelines

## Code Standards

### TypeScript

- Use **strict mode**: `"strict": true` in tsconfig
- Avoid `any`: Use `unknown` or specific types
- Export types explicitly
- Use **interfaces** for objects, **types** for unions

```typescript
// ✅ Good
interface User {
  id: string
  email: string
  role: 'admin' | 'user'
}

// ❌ Avoid
const user: any = { id: '123' }
```

### Components

- Use **functional components** with hooks
- Extract complex logic to custom hooks
- Memoize expensive computations
- Use composition over prop drilling

```typescript
// ✅ Good
const UserProfile: React.FC<{ userId: string }> = ({ userId }) => {
  const user = useUser(userId)
  return <div>{user?.name}</div>
}

// ❌ Avoid
const UserProfile = ({ userId, ...props }) => {
  // Deep prop drilling
}
```

### API Routes

- Use **consistent naming**: `/api/resource`, `/api/resource/{id}`
- Validate **all inputs**: Use Joi or Zod
- Return **consistent responses**
- Include **proper error handling**

```typescript
// ✅ Good
fastify.post<{ Body: CreateUserRequest }>('/api/users', {
  schema: {
    body: userSchema,
  },
  handler: async (request, reply) => {
    const user = await createUser(request.body)
    return { success: true, data: user }
  },
})

// ❌ Avoid
fastify.post('/api/users', async (req, res) => {
  const user = await createUser(req.body) // No validation
  res.send(user)
})
```

### Database Queries

- Use **parameterized queries** (always with Supabase)
- Fetch **only needed columns**
- Use **indexes** for common filters
- Avoid **N+1 queries**

```typescript
// ✅ Good
const users = await supabase
  .from('users')
  .select('id, email, name')
  .eq('workspace_id', workspaceId)
  .limit(100)

// ❌ Avoid
const users = await supabase.from('users').select('*') // Gets all columns
```

## Git Workflow

### Branch Naming

```
feature/description       - New feature
fix/description          - Bug fix
refactor/description     - Code cleanup
docs/description         - Documentation
```

### Commit Messages

```
feat: Add user authentication
fix: Resolve webhook retry issue
refactor: Simplify error handling
docs: Update API documentation

Format: <type>: <description>
- Be concise and descriptive
- Use imperative mood
- Reference issue #123 if applicable
```

### Pull Requests

1. Create feature branch from `main`
2. Write tests for new features
3. Run `pnpm lint && pnpm type-check`
4. Open PR with description
5. Address review comments
6. Merge when approved

## Testing

### Unit Tests

```typescript
// apps/api/src/__tests__/authService.test.ts
import { describe, it, expect } from 'vitest'
import { validateEmail } from '../services/authService'

describe('validateEmail', () => {
  it('validates correct email', () => {
    expect(validateEmail('test@example.com')).toBe(true)
  })

  it('rejects invalid email', () => {
    expect(validateEmail('invalid')).toBe(false)
  })
})
```

### Integration Tests

```typescript
// apps/api/src/__tests__/users.integration.test.ts
import { test } from 'vitest'
import { build } from '../app'

test('POST /api/users creates user', async () => {
  const app = await build()
  const res = await app.inject({
    method: 'POST',
    url: '/api/users',
    payload: { email: 'test@example.com' }
  })
  expect(res.statusCode).toBe(201)
})
```

### E2E Tests

```typescript
// apps/web/e2e/auth.spec.ts
import { test, expect } from '@playwright/test'

test('user can login', async ({ page }) => {
  await page.goto('http://localhost:3000/login')
  await page.fill('input[name="email"]', 'test@example.com')
  await page.fill('input[name="password"]', 'password')
  await page.click('button:has-text("Login")')
  await expect(page).toHaveURL('/dashboard')
})
```

## Performance

### Frontend

- **Code splitting**: Use dynamic imports for routes
- **Image optimization**: Use Next.js Image component
- **Bundle size**: Monitor with `next/bundle-analyzer`
- **Lazy loading**: For below-the-fold content

```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('./Heavy'), {
  loading: () => <div>Loading...</div>,
  ssr: false,
})
```

### Backend

- **Database indexes**: For frequently queried columns
- **Caching**: Use Redis for hot data
- **Pagination**: Always limit result sets
- **Connection pooling**: PostgreSQL maintains pool

```typescript
// Cache expensive queries
const cachedData = await redis.get(`users:${userId}`)
if (!cachedData) {
  const data = await fetchFromDB(userId)
  await redis.setex(`users:${userId}`, 3600, JSON.stringify(data))
}
```

### Monitoring

```bash
# Check bundle size
pnpm analyze

# Check dependencies
pnpm audit

# Check unused code
# Use VS Code: unused variables warning
```

## Error Handling

### Frontend

```typescript
try {
  const data = await fetch('/api/users')
  if (!data.ok) throw new Error('Failed to fetch')
} catch (error) {
  console.error('Error:', error)
  // Show user-friendly message
  toast.error('Failed to load users')
}
```

### Backend

```typescript
fastify.get('/api/users', async (request, reply) => {
  try {
    const users = await fetchUsers()
    return { success: true, data: users }
  } catch (error) {
    fastify.log.error(error)
    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch users',
    })
  }
})
```

## Logging

### Frontend

```typescript
console.log('INFO:', 'User logged in')
console.warn('WARNING:', 'Something might be wrong')
console.error('ERROR:', error)
```

### Backend

```typescript
import pino from 'pino'

const logger = pino()

logger.info({ userId: '123' }, 'User created')
logger.error({ error }, 'Database error')
logger.warn('Webhook retry #3')
```

## Documentation

- **Code comments**: Explain "why", not "what"
- **README**: Keep updated with changes
- **API docs**: Swagger/OpenAPI format
- **Architecture**: Document design decisions

```typescript
// ✅ Good - Explains why
// We retry webhooks 3 times because external APIs may have temporary issues
const MAX_RETRIES = 3

// ❌ Avoid - States the obvious
// Set max retries to 3
const MAX_RETRIES = 3
```

## Review Checklist

Before submitting a PR:

- [ ] Code follows project style guide
- [ ] All tests pass: `pnpm test`
- [ ] Linting passes: `pnpm lint`
- [ ] Type checking passes: `pnpm type-check`
- [ ] No console errors/warnings
- [ ] Performance impact assessed
- [ ] Documentation updated
- [ ] No secrets committed

## Tools & Commands

```bash
# Development
pnpm dev              # Start all services
pnpm dev:web         # Frontend only
pnpm dev:api         # Backend only

# Testing
pnpm test            # Run tests
pnpm test --watch    # Watch mode
pnpm test:coverage   # Coverage report
pnpm test:e2e        # E2E tests

# Linting & Formatting
pnpm lint            # Check for issues
pnpm format          # Auto-format code
pnpm type-check      # TypeScript check

# Database
pnpm db:migrate      # Run migrations
pnpm db:seed         # Seed data
pnpm db:reset        # Reset database

# Building
pnpm build           # Build all packages
pnpm build:web       # Build frontend
pnpm build:api       # Build backend
```

---

For more information, see README.md and individual package documentation.
