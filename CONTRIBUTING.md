# Contributing Guide

Thank you for your interest in contributing to FlowForge! This document provides guidelines for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/flowforge.git`
3. Add upstream: `git remote add upstream https://github.com/flowforge/flowforge.git`
4. Create a branch: `git checkout -b feature/my-feature`
5. Install dependencies: `pnpm install`

## Development Setup

See [README.md](../README.md) for detailed setup instructions.

Quick start:
```bash
.\scripts\setup.ps1   # Windows
./scripts/setup.sh    # macOS/Linux
pnpm dev
```

## Making Changes

### Before You Code

1. Check existing [issues](https://github.com/flowforge/flowforge/issues)
2. Create an issue for new features
3. Discuss breaking changes in issue first
4. Assign yourself to issue

### Code Style

Follow the [Development Guidelines](./DEVELOPMENT.md):

- ESLint + Prettier formatting
- TypeScript strict mode
- Conventional commit messages
- Tests for new features

### Commit Guidelines

```bash
# Good commit messages
git commit -m "feat: Add webhook retry logic"
git commit -m "fix: Resolve memory leak in workers"
git commit -m "refactor: Simplify auth middleware"
git commit -m "docs: Update API documentation"

# Format: type: description
# Types: feat, fix, refactor, docs, test, chore, perf
```

### Writing Tests

Every feature should have tests:

```typescript
// Unit test
describe('validateWebhookURL', () => {
  it('accepts valid URLs', () => {
    expect(validateWebhookURL('https://example.com/webhook')).toBe(true)
  })
})

// Integration test
test('POST /api/webhooks creates webhook', async () => {
  const res = await app.inject({
    method: 'POST',
    url: '/api/webhooks',
    payload: { url: 'https://example.com/webhook' }
  })
  expect(res.statusCode).toBe(201)
})
```

## Submitting Changes

### 1. Push Your Branch

```bash
git push origin feature/my-feature
```

### 2. Create Pull Request

On GitHub:
- Title: Clear, concise description
- Description: Explain changes and rationale
- Link: Reference related issue (#123)
- Screenshots: For UI changes
- Checklist: Confirm all items done

### 3. PR Checklist

```
- [ ] Code follows style guide
- [ ] Tests added/updated
- [ ] Tests pass: `pnpm test`
- [ ] Linting passes: `pnpm lint`
- [ ] Types pass: `pnpm type-check`
- [ ] No console errors
- [ ] Documentation updated
- [ ] No secrets in code
```

### 4. Review Process

- Wait for reviewer assignment
- Address feedback promptly
- Request re-review after changes
- Merge when approved

## Areas to Contribute

### Documentation
- Update README
- API documentation
- Architecture decisions
- Troubleshooting guide
- Code examples

### Frontend
- New components
- Page improvements
- Performance optimization
- Accessibility fixes
- Mobile responsiveness

### Backend
- API endpoints
- Database migrations
- Error handling
- Validation
- Performance optimization

### Infrastructure
- Docker improvements
- GitHub Actions workflows
- Database schema
- Environment configuration

### Testing
- Unit tests
- Integration tests
- E2E tests
- Test coverage

## Reporting Bugs

### Create a Bug Report

1. Check if bug already reported
2. Create issue with:
   - **Title**: Clear problem statement
   - **Description**: What happened vs expected
   - **Reproduction**: Steps to reproduce
   - **Environment**: OS, Node version, etc.
   - **Logs**: Any error messages
   - **Screenshots**: If applicable

### Bug Report Template

```markdown
## Description
[Clear description of the bug]

## Steps to Reproduce
1. [First step]
2. [Second step]
3. [...]

## Expected Behavior
[What should happen]

## Actual Behavior
[What actually happened]

## Environment
- OS: Windows 11 / macOS 13 / Ubuntu 22.04
- Node.js: 18.17.0
- pnpm: 8.0.0

## Logs
```
[Paste any error messages/logs]
```

## Screenshots
[If applicable]
```

## Feature Requests

### Create a Feature Request

1. Check if feature already requested
2. Create issue with:
   - **Title**: Clear feature description
   - **Motivation**: Why is this needed?
   - **Use Case**: How would users benefit?
   - **Suggested Implementation**: Optional
   - **Context**: Related features

### Feature Request Template

```markdown
## Description
[Clear description of desired feature]

## Motivation
[Why is this feature needed?]

## Use Case
[How would users benefit from this?]

## Suggested Implementation
[Optional technical approach]

## Alternatives
[Other ways to solve this]

## Additional Context
[Links, screenshots, etc.]
```

## Code Review Guidelines

### For Reviewers

When reviewing code:
- Provide constructive feedback
- Explain "why" for suggestions
- Approve when quality meets standards
- Request changes if needed
- Be respectful and encouraging

### For Authors

When receiving feedback:
- Ask for clarification if needed
- Respond to all comments
- Update code based on feedback
- Mark conversations as resolved
- Request re-review

## Community Standards

### Be Respectful

- Treat others with respect
- Welcome diverse perspectives
- Use inclusive language
- Assume good intent

### Be Helpful

- Help others understand your changes
- Answer questions patiently
- Share knowledge and experience
- Mentor newer contributors

### Be Responsible

- Keep discussions on-topic
- Respect project guidelines
- Report issues appropriately
- Don't spam or self-promote

## License

By contributing to FlowForge, you agree that your contributions will be licensed under the MIT License.

## Questions?

- **Documentation**: See docs/ folder
- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Email**: Contact maintainers

---

Thank you for contributing to FlowForge! 🎉
