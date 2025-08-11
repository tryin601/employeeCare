# architecture.md — System Architecture Guide

## 1. Tech Stack Overview
- **Frontend**: Next.js (App Router) + TypeScript + Tailwind CSS  
- **Backend**: Supabase (PostgreSQL), Auth (GoTrue), Storage, Edge Functions  
- **Hosting**: Vercel (frontend), Supabase Cloud (backend, optional AWS self-hosting for scale)

---

## 2. High-Level Architecture

### 2.1 Multi-Tenant Design with Supabase & RLS
- Single Supabase instance with **multi-tenancy via tenant_id + Row-Level Security (RLS)**. All tables include `tenant_id`, enforced in RLS policies. ([turn0search0])  
- Tenant schema in `tenants` table with region, organization metadata.  
- Shared tables (e.g. learning modules) live in public schema without tenant_id. Use `dim_shared_*` dimension tables.  
- Benefit: cost-effective autofit, centralized upgrades, strict access control per tenant.

### 2.2 Multi-Region Read Replicas
- Supabase enabled **read replicas across Canadian regions** for low-latency reads. Configure write to primary region and read-policy to nearest replica. ([turn0search10])  
- Hosts close to Ontario, Quebec, BC ensure <100ms read latency.

### 2.3 Edge Functions and Caching Layer
- Use Supabase Edge Functions (serverless) for API endpoints (e.g. booking, scoring triggers).  
- Cache heavy dashboard queries with TTL caching (Redis or Supabase Edge KV) for performance. ([turn0search6]turn0search2)

### 2.4 Real-Time Updates
- Use Supabase real-time subscription (PostgreSQL `LISTEN`/`NOTIFY`) to power live dashboard alerts and forum updates. ([turn0search8])

---

## 3. Code Organization & Modules

### 3.1 Frontend (Next.js / App Router)
```
/app
/auth
- login/page.tsx
- middleware.ts
/dashboard
- page.tsx
- components/
/checkin
- page.tsx
- components/
/forum
- page.tsx
/recommendations
- page.tsx

/components # shared UI buttons, forms, cards
/lib
/api # Supabase client wrappers
/hooks # React hooks (useAuth, useCheckin)
/utils
validation.ts
constants.ts
```
- **Feature-based structure** ensures separation of concerns and modularity. ([turn0search1])  
- Shared UI components in `/components`, shared logic in `/lib/hooks` and `/utils`.

### 3.2 Backend (Supabase + Edge Functions)
- **Database Schema**: `caregivers`, `checkins`, `risk_scores`, `forum_posts`, `therapist_sessions`, `learning_modules`, etc. All include `tenant_id`.
- **Row-Level Security**: Policies restricting data by authenticated user's `tenant_id` and opt-in status.
- **Edge Functions**:
  - `submit-checkin` (calculate risk, insert record)
  - `book-session` (create masked therapist session)
  - `forum-post` (submit and moderate content)
- Authentication with Supabase Auth; all API calls validated with JWT.

---

## 4. Performance & Scalability

### 4.1 Scaling to 10,000 caregivers
- **Connection pooling** via Supabase project's built‑in connection pooling.  
- **Partition heavy tables** (e.g., `checkins`) by date or tenant if growth surpasses ~10M rows. ([turn0search0])  
- Use **read replicas and caching** for dashboard and analytics endpoints to offload read traffic.

### 4.2 Query Optimization
- Index by `(tenant_id, date)` on check-in and risk tables.  
- Use prepared statements and optimized SQL for aggregation queries.

### 4.3 Monitoring & Failover
- Monitor database performance using Supabase dashboard and logging. Set alerts on latency, error rates. ([turn0search2])  
- Enable automated backups and point-in-time recovery.  
- Plan for disaster recovery by snapshotting and fallback region.

---

## 5. Security & Compliance

- **Encryption** in transit (TLS) and at rest (AES‑256).  
- **RLS enforcement** restricts all data access per tenant/user.  
- **Audit logging** for sensitive operations (consent, booking, moderator actions).  
- **Serverless edge authenticity** enforced with JWT validation.  
- **Compliance readyness**: GDPR/PIPEDA with opt-in consent data stored, revocation managed, anonymization by T0 epics.

---

## 6. API & Data Flow

### 6.1 API Endpoints (via Edge Functions / Next.js API)
| Endpoint               | Method | Input                           | Output                          | Notes                                      |
|------------------------|--------|----------------------------------|----------------------------------|--------------------------------------------|
| /submit-checkin        | POST   | mood, fatigue, burnout answers   | riskScore, message, status       | triggers risk engine, anonymizes input     |
| /get-dashboard-stats   | GET    | date range, filters              | aggregated risk %, trends        | read from replica cache where possible     |
| /submit-forum-post     | POST   | post content, tags               | moderation status                | writes moderated queue                      |
| /book-session          | POST   | availability, type               | session ID, masked confirmation  | encrypted tenant aware booking             |
| /get-recommendations   | GET    | caregiver risk level             | list of micro-content items      | cacheable per risk tier                     |

Edge functions validate JWT, apply RLS and tenant filtering, and signal front-end updates via real-time channels.

---

## 7. DevOps & CI/CD

- **Next.js** deployed via Vercel with preview environments.  
- **Edge Functions** and database migrations performed via CI pipeline to Supabase staging then production.  
- **Linting/Formatting**: ESLint, Prettier, Tailwind linting.  
- **Type Safety**: TypeScript enforced across both frontend and backend codebase. 

---

## 8. Modular Coding & Best Practices

- **Shared services/utilities** for auth client wrappers, RLS logic, scoring functions. Avoid forks.  
- **Common UI components**: buttons, cards, forms extracted and reused.  
- **Clear API abstraction layers**: `lib/api/*.ts` wrappers over fetch/edge functions.  
- **Strict separation**: Feature modules unaware of other features’ internals.  
- **Unit/integration testing**: Use Jest/React Testing Library for component logic; Supabase testing sandbox for backend flows.

---

## 9. Path to Future Enhancements

- **Phase 3+**: Integration with HRIS (via edge functions)  
- **Predictive analytics** and ML risk modeling (using Postgres ML extensions or external endpoints)  
- **Internationalization (Français) and multi-language content**  
- **Passive detection via usage patterns or optional wearable input**

---

## 10. Summary

This architecture supports:
- **Scalability** for 10k+ caregivers with caching, replication, partitioning.  
- **Security/Privacy** via RLS, encryption, auditing, anonymized storage.  
- **Modular maintainability** via clean folder and service separation, shared utilities, and component reuse.  
- **Performance** using Next.js SSR, static edge functions, read replicas, and caching.
