# PLAN.md - Privacy-First Data Architecture (Frontend-First)

## Epic: P0-1 - Privacy-First Data Architecture

### Objectives & Scope
Build the frontend foundation for privacy-first data architecture as specified in PRD.md (lines 53-67), focusing on UI components, consent flows, and mock data structures that enforce privacy principles. This frontend-first approach will create all necessary UI patterns and data structures for seamless backend integration later.

### Task Breakdown

#### 1. Privacy UI Components
- [ ] Create consent modal component with FRIES principles
- [ ] Build consent management settings page
- [ ] Implement privacy notice banner
- [ ] Create anonymized user display components
- [ ] Build data usage transparency widgets

#### 2. Mock Data Architecture
- [ ] Design anonymized caregiver data structure
- [ ] Create pseudonym token generation system
- [ ] Build mock data generator (500+ caregiver records)
- [ ] Implement aggregate data calculation utilities
- [ ] Create mock audit log structure

#### 3. Consent State Management
- [ ] Implement consent tracking system (localStorage/context)
- [ ] Create consent gating hooks
- [ ] Build consent verification utilities
- [ ] Implement opt-out flow state management
- [ ] Create consent audit trail mock

#### 4. Privacy-First Dashboard Components
- [ ] Build aggregate-only metric displays
- [ ] Create anonymized data visualizations
- [ ] Implement privacy-safe filtering options
- [ ] Design cohort-based views (no individual data)
- [ ] Build trust score indicator component

#### 5. Documentation & Testing
- [ ] Document privacy component usage
- [ ] Create privacy testing checklist
- [ ] Write unit tests for consent flows
- [ ] Create E2E tests for privacy gates
- [ ] Document mock-to-real transition plan

### Dependencies Mapping
- **Next.js 14+**: Already installed, base framework
- **TypeScript**: For type-safe privacy controls
- **Tailwind CSS**: For consistent privacy UI styling
- **React Context/Hooks**: For consent state management
- **LocalStorage**: For persisting consent choices (mock)

### Acceptance Criteria
1. ✅ Mandatory consent gating UI before any data collection (PRD line 62)
2. ✅ Leadership views show only aggregated metrics, no personal identifiers (PRD line 63)
3. ✅ Plain-language consent modal implementation (PRD line 75)
4. ✅ Consent audit log accessible in settings (PRD line 79)
5. ✅ All mock data is anonymized by default
6. ✅ 500+ realistic caregiver records in mock dataset
7. ✅ Privacy components marked with // MOCK_ONLY where applicable

### Test Strategy

#### Unit Tests
- Consent modal component behavior
- Pseudonym token generation logic
- Aggregate calculation utilities
- Privacy gating hook functionality
- Consent state management

#### Integration Tests
- Consent flow from entry to dashboard
- Opt-out process and data removal
- Audit log generation and display
- Privacy settings page functionality

#### E2E Tests
- New user consent journey
- Returning user with saved consent
- Leadership dashboard privacy enforcement
- Opt-out and re-consent flow

### Implementation Details

#### UI Components (from design.md)
- Consent Modal: Full-screen overlay with FRIES principles
- Privacy Settings: Dedicated page in user profile
- Dashboard: Aggregate-only views for leadership
- Trust Indicators: Visual privacy status throughout app

#### Data Models (from architecture.md)
```typescript
// Mock structures to implement
interface AnonymizedCaregiver {
  pseudonymToken: string;
  riskScore?: number;
  aggregateGroupId: string;
  // No PII fields
}

interface ConsentRecord {
  timestamp: string;
  consentType: string;
  granted: boolean;
  revokedAt?: string;
}

interface AggregateMetrics {
  cohortId: string;
  averageRiskScore: number;
  participationRate: number;
  // No individual data
}
```

#### Mock Data Requirements
- 500+ caregiver records with realistic distribution
- Variety of consent states and timestamps
- Risk scores following normal distribution
- Multiple cohort groupings for aggregation
- Audit logs showing consent history

### Risk Mitigation
- **Risk**: Accidental PII exposure in UI
  - **Mitigation**: Strict TypeScript interfaces excluding PII fields
- **Risk**: Consent state not persisting
  - **Mitigation**: LocalStorage backup with session verification
- **Risk**: Mock data containing real names
  - **Mitigation**: Use generated pseudonyms only

---

**⏸️ AWAITING HUMAN APPROVAL TO PROCEED**

*No implementation will begin until this PLAN.md is approved per CLAUDE.md requirements.*