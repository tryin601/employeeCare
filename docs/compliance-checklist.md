# Specification Compliance Checklist
*Mandatory validation for ALL features and components*

## Pre-Implementation Validation

### ✅ Required Document References
**EVERY implementation MUST explicitly reference:**
- [ ] **PRD.md** - Epic/feature requirements and acceptance criteria
- [ ] **design.md** - UI/UX specifications, colors, typography, components
- [ ] **architecture.md** - Technical implementation, API contracts, security

### ✅ PLAN.md Requirements
**Before ANY coding begins:**
- [ ] PLAN.md created with explicit references to all three specs
- [ ] Objectives mapped to PRD.md epic requirements
- [ ] UI/UX approach validated against design.md sections
- [ ] Technical approach aligned with architecture.md guidelines
- [ ] Human approval obtained for PLAN.md

## Design.md Compliance Checklist

### Colors & Branding (Section 3.1)
- [ ] All colors use Bayshore corporate palette tokens
- [ ] Primary brand color: `#0081A2` for buttons, links
- [ ] Brand dark: `#005072` for hover/active states
- [ ] Brand light: `#C8EEFA` for tints, backgrounds
- [ ] Interactive colors match design.md specifications
- [ ] Semantic status colors (info, warning, emergency, success) implemented correctly
- [ ] Greyscale palette follows design.md exact hex values

### Typography (Section 3.2)
- [ ] Display text uses Bree Serif font family
- [ ] Headers (H1-H3) use Open Sans with correct weights (700)
- [ ] Body text uses Open Sans 16px/400 weight
- [ ] Button text uses Open Sans 16px/700 weight
- [ ] Font sizes match exact pixel specifications
- [ ] Line heights follow design.md specifications

### Components (Section 4)
- [ ] **Buttons**: Solid teal (#0081A2) primary, outline secondary
- [ ] **Button States**: hover, active, focus outline, disabled implemented
- [ ] **Inputs**: Label above, soft grey placeholder, error states with red border
- [ ] **Cards**: White background, rounded corners, subtle shadow, 16px padding
- [ ] **Alert Banners**: Teal background, icon + message, 5s auto-dismiss for non-critical

### Layout & Spacing (Section 3.3)
- [ ] 8px base grid system implemented (4,8,16,24,32,40)
- [ ] 12-column grid with 24px gutters
- [ ] Responsive breakpoints: 640/768/1024/1280/1440
- [ ] Standard card padding: 16px, global margin: 24px

### Accessibility (Section 6)
- [ ] Contrast ratio ≥ 4.5:1 for all text/background combinations
- [ ] Keyboard navigation support for all interactive elements
- [ ] Focus styles visible and consistent
- [ ] Alt-text for all images and icons
- [ ] Plain language for consent and instructions

## PRD.md Compliance Checklist

### Epic Alignment
- [ ] Feature maps to specific PRD.md epic
- [ ] Objectives clearly stated and measurable
- [ ] OKRs/Metrics identified and trackable
- [ ] Acceptance criteria explicitly met
- [ ] Out-of-scope items respected (no feature creep)

### Privacy & Compliance (P0 Epics)
- [ ] FRIES-based consent implementation
- [ ] Complete anonymization with pseudonym tokens
- [ ] PIPEDA/PHIPA compliance verified
- [ ] No PII visible to leadership without explicit consent
- [ ] Consent gating UI before surveys/data collection

### User Flows (P1-P2 Epics)
- [ ] Self-check-in completion time ≤ 3 minutes
- [ ] Risk scoring generated instantly post-submission
- [ ] Dashboard loads under 2 seconds
- [ ] Anonymous forum posting with masked IDs
- [ ] Therapist booking excludes caregiver identity

## Architecture.md Compliance Checklist

### Code Organization (Section 3.1)
- [ ] Feature-based folder structure under `/app`
- [ ] Shared UI components in `/components`
- [ ] Business logic in `/lib/hooks` and `/lib/api`
- [ ] Utilities in `/utils`
- [ ] Clear separation of concerns maintained

### API Contracts (Section 6.1)
- [ ] Mock functions follow exact endpoint specifications
- [ ] Input/output formats match architecture.md table
- [ ] JWT validation implemented for protected endpoints
- [ ] Tenant-aware filtering applied
- [ ] Error handling follows consistent patterns

### Security (Section 5)
- [ ] Encryption in transit (TLS) and at rest (AES-256)
- [ ] Row-Level Security (RLS) policies enforced
- [ ] Audit logging for sensitive operations
- [ ] JWT validation for all API calls
- [ ] Multi-tenant isolation with tenant_id

### Performance (Section 4)
- [ ] Database queries optimized with proper indexes
- [ ] Caching implemented for heavy dashboard queries
- [ ] Connection pooling configured
- [ ] Real-time updates via Supabase subscriptions

## Component-Level Checklist

### Every React Component Must Have:
- [ ] **Spec Comments**: `// PRD.md Epic X | design.md Section Y | architecture.md Section Z`
- [ ] **TypeScript**: Strict typing with no `any` types
- [ ] **Accessibility**: ARIA labels, keyboard navigation, focus management
- [ ] **Error Boundaries**: Proper error handling and user feedback
- [ ] **Loading States**: Appropriate loading indicators
- [ ] **Responsive Design**: Mobile-first approach with design.md breakpoints

### CSS/Styling Requirements:
- [ ] Tailwind CSS classes align with design.md specifications
- [ ] Custom CSS follows 8px base grid system
- [ ] Color tokens use design.md palette exactly
- [ ] Font families match design.md typography section
- [ ] Spacing follows design.md specifications (16px, 24px, etc.)

## Testing & Quality Assurance

### Required Tests:
- [ ] Unit tests for component logic
- [ ] Integration tests for API endpoints
- [ ] Accessibility tests (WCAG 2.1 AA)
- [ ] Visual regression tests for design consistency
- [ ] Performance tests for load times

### Quality Gates:
- [ ] ESLint passes with no warnings
- [ ] TypeScript compilation successful
- [ ] All tests pass (85%+ coverage minimum)
- [ ] Lighthouse accessibility score ≥ 95
- [ ] Design review approval obtained

## Documentation Requirements

### Every Feature Must Include:
- [ ] Component documentation with prop interfaces
- [ ] API endpoint documentation
- [ ] User flow documentation
- [ ] Accessibility features documented
- [ ] Known limitations or technical debt noted

## Approval Gates

### Before Code Merge:
- [ ] All checklist items completed
- [ ] Specification compliance verified
- [ ] Human approval obtained
- [ ] Regression tests passed
- [ ] Performance benchmarks met

---

## Emergency Stop Conditions

**Halt immediately if:**
- 🚨 Specification ambiguity discovered
- 🚨 Security vulnerability identified
- 🚨 Privacy risk detected
- 🚨 Architecture conflict found
- 🚨 Performance degradation measured

---

*This checklist must be completed for every feature, component, and epic. No exceptions.*