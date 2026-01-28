# FreeDeskSpace

Multi-tenant SaaS platform for booking/renting idle assets (desks, parking spaces, storage, ghost kitchens).

## 🚀 Quick Start

**Get started in 5 minutes:**
1. [Quick Start Guide](QUICKSTART.md) - Complete setup instructions
2. [Development Plan](DEVELOPMENT_PLAN.md) - Full implementation roadmap
3. [Testing Checklist](TESTING_CHECKLIST.md) - Test scenarios and validation

## 📊 Current Status

| Phase | Status | Completion |
|-------|--------|------------|
| Phase 0: Infrastructure | ✅ Complete | 100% |
| Phase 1: Auth & Multi-tenant | ✅ Complete | 100% |
| Phase 2: Category Templates | ✅ Complete | 100% |
| Phase 3: Asset Management | ⏳ Pending | 0% |
| Phase 4: Booking System | ⏳ Pending | 0% |
| Phase 5: Payments | ⏳ Pending | 0% |
| Phase 6: Notifications | ⏳ Pending | 0% |
| Phase 7: Admin Dashboards | ⏳ Pending | 0% |
| Phase 8: Area Portals | ⏳ Pending | 0% |
| Phase 9: Launch Prep | ⏳ Pending | 0% |

## Architecture

**Technology Stack:**
- **Backend**: NestJS + TypeScript + PostgreSQL + Redis
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Database**: PostgreSQL 15 with Row-Level Security
- **Cache/Queue**: Redis 7 with BullMQ
- **Infrastructure**: Docker + Docker Compose (local), AWS (production)

## Multi-Tenancy Design

**Strategy**: Logical data separation with shared database
- `tenant_id` column on all tables (category portals)
- `area_id` column on all tables (area portals)
- Subdomain-based routing (`desk.yourplatform.com`, `shibuya.yourplatform.com`)
- Application-level tenant context middleware

## Project Structure

```
freedeskspace/
├── backend/                 # NestJS backend API
│   ├── src/
│   │   ├── modules/        # Feature modules
│   │   │   ├── auth/      # Authentication (JWT)
│   │   │   ├── users/     # User management
│   │   │   ├── tenants/   # Multi-tenant management
│   │   │   ├── categories/# Category templates
│   │   │   ├── assets/    # Asset management
│   │   │   ├── bookings/  # Booking engine
│   │   │   ├── payments/  # Stripe/Square integration
│   │   │   └── notifications/# Email notifications
│   │   ├── common/        # Shared utilities
│   │   └── config/        # Configuration files
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Next.js 14 frontend
│   ├── src/
│   │   ├── app/          # App Router pages
│   │   ├── components/   # React components
│   │   ├── lib/          # Utilities (API client, etc.)
│   │   ├── store/        # Zustand state management
│   │   └── types/        # TypeScript types
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml     # Local development
```

## Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+
- npm/yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd freedeskspace
   ```

2. **Start services with Docker Compose**
   ```bash
   docker-compose up -d
   ```

3. **Install dependencies and run**
   ```bash
   # Backend
   cd backend
   npm install
   npm run start:dev

   # Frontend (in another terminal)
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/api/docs
   - PostgreSQL: localhost:5432
   - Redis: localhost:6379

### Environment Configuration

**Backend** (`.env.development`):
```bash
NODE_ENV=development
PORT=3000
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=freedeskspace
REDIS_HOST=redis
REDIS_PORT=6379
JWT_SECRET=your-secret-key
```

**Frontend** (`.env.local`):
```bash
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Development Phases

### Phase 0: Infrastructure Setup ✅
- NestJS backend structure
- Next.js 14 frontend structure
- Docker Compose development environment
- PostgreSQL + Redis setup
- ESLint, Prettier configuration

### Phase 1: Auth & Multi-Tenancy (Weeks 3-4)
- JWT authentication with refresh tokens
- User roles and permissions
- Tenant context middleware
- Subdomain-based routing
- Email verification flows

### Phase 2: Category Templates (Weeks 5-6)
- Dynamic form engine
- Template builder UI
- 4 initial templates (desk, parking, storage, ghost_kitchen)
- Category-specific validation

### Phase 3: Asset Management (Weeks 7-8)
- Business onboarding
- Asset registration with dynamic fields
- Image uploads to S3
- Search and filtering
- Map integration

### Phase 4: Booking System (Weeks 9-10)
- Time slot availability engine
- Booking workflow
- Calendar UI
- Conflict detection
- Approval workflows

### Phase 5: Payments (Week 11)
- Stripe/Square integration
- Platform fee calculation
- Webhook handling
- Refund processing

### Phase 6: Notifications (Week 12)
- Email templates
- Notification queue
- User preferences

### Phase 7: Admin Dashboards (Weeks 13-14)
- Platform admin tools
- Tenant admin tools
- Analytics and reports

### Phase 8: Area Portals (Week 15)
- Multi-category search
- Geographic filtering
- Area-specific content

### Phase 9: Launch Prep (Weeks 16-18)
- Performance optimization
- Security hardening
- Testing (>80% coverage)
- Documentation

## Key Modules

### Backend

**Tenants Module** (`backend/src/modules/tenants/`):
- Multi-tenant architecture core
- Subdomain/Path-based routing
- Tenant context injection
- Area portal management

**Categories Module** (`backend/src/modules/categories/`):
- Category template definitions
- Dynamic field schemas
- Template-based validation
- Inventory models (time_slot, daily, quantity, capacity)

**Bookings Module** (`backend/src/modules/bookings/`):
- Real-time availability checking
- Time slot conflict prevention
- Approval workflows
- Cancellation logic

### Frontend

**API Client** (`frontend/src/lib/api/api-client.ts`):
- Axios-based HTTP client
- Automatic token injection
- Tenant context handling
- Token refresh logic

**Auth Store** (`frontend/src/store/auth-store.ts`):
- Zustand state management
- User authentication state
- Persistent storage

## Testing

```bash
# Backend
cd backend
npm run test           # Unit tests
npm run test:e2e       # End-to-end tests
npm run test:cov       # Coverage report

# Frontend
cd frontend
npm run test          # Jest tests
```

## Build for Production

```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
npm run start
```

## Deployment

**Staging/Production**: AWS
- RDS PostgreSQL (Multi-AZ)
- ElastiCache Redis
- S3 for images/documents
- CloudFront CDN
- Route53 for DNS

## License

Proprietary - All rights reserved

## Contributing

1. Create a feature branch
2. Make your changes
3. Write tests
4. Run linting and formatting
5. Submit a pull request

## Support

For questions or issues, contact the development team.
