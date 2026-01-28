# Contributing to FreeDeskSpace

## Development Workflow

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- Git

### Setup

1. **Fork and clone the repository**
   ```bash
   git clone <your-fork-url>
   cd freedeskspace
   ```

2. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. **Start development environment**
   ```bash
   docker-compose up -d
   ```

### Code Style

**Backend (NestJS)**:
- ESLint + Prettier configured
- Run `npm run lint` before committing
- Run `npm run format` to format code

**Frontend (Next.js)**:
- ESLint + Prettier configured
- Run `npm run lint` before committing
- Run `npm run format` to format code

### Commit Convention

Follow conventional commits:

```
feat: add user authentication
fix: resolve booking conflict bug
docs: update API documentation
refactor: simplify tenant context injection
test: add booking service unit tests
chore: update dependencies
```

### Branch Strategy

- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches
- `hotfix/*` - Production hotfixes

### Pull Request Process

1. Update documentation
2. Ensure all tests pass
3. Update CHANGELOG.md
4. Request review from team
5. Address feedback
6. Merge after approval

## Testing

### Backend Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

### Frontend Tests

```bash
npm run test
```

### Test Coverage Requirements

- Unit tests: >80% coverage
- E2E tests: All critical paths
- No tests skipped without reason

## Code Review Guidelines

### Review Checklist

- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console.log statements
- [ ] No hardcoded values
- [ ] Error handling implemented
- [ ] Security considerations addressed

### Review Process

1. Automated checks must pass
2. At least one approval required
3. All comments resolved
4. Squash and merge to develop

## Issue Reporting

### Bug Reports

Include:
- Description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details
- Screenshots (if applicable)

### Feature Requests

Include:
- Use case description
- Proposed solution
- Alternative approaches
- Potential impact

## Questions?

Contact the development team or create a discussion.
