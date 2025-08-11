# CLAUDE.md - Project Ground Rules
*Version 2.0 - Refined*

## 🎯 Core Principles

### 1. Strict Specification Adherence
**Follow these documents exactly - no exceptions:**
- `PRD.md` — Product requirements and features
- `design.md` — UI/UX specifications and component hierarchy
- `architecture.md` — Technical implementation details

### 2. No Invention Policy
**Never create or assume:**
- ❌ Features not in PRD.md
- ❌ UI elements not in design.md
- ❌ APIs/data models not in architecture.md

### 3. Code Reusability First
- ✅ Always check for existing solutions
- ✅ Reuse utilities, services, and components
- ✅ Only create new code when explicitly required

### 4. Systematic Debugging
- 🔍 One bug at a time
- 📋 Plan before solving
- 🚶 Step-by-step resolution

### 5. Frontend-First Development
- 🎨 Build UI with mock data first
- 🔌 Design for seamless backend integration
- 📊 Mock data must match architecture.md contracts

---

## 🚀 Epic Workflow Protocol

### Required Steps (Per Epic)

1. **Epic Selection**
   - Human selects epic from PRD.md
   - Claude acknowledges selection

2. **Planning Phase** 
   ```
   Enter: ultrathink/planning mode
   Output: PLAN.md containing:
   - Objectives & scope
   - Task breakdown
   - Dependencies mapping
   - Acceptance criteria
   - Test strategy
   ```

3. **Approval Gate**
   - ⏸️ **STOP - Await human approval**
   - No coding until PLAN.md approved

4. **Implementation Phase**
   ```bash
   cd /implementation
   - Build UI components (mock data)
   - Implement/stub backend logic
   - Write comprehensive tests
   - Commit with standard message format
   ```

5. **Quality Assurance**
   - Run full regression suite
   - Verify all previous epics still pass
   - Document any issues found

6. **Documentation Update**
   - Update `coverage.md` with:
     - Epic ID and name
     - Tests added (count)
     - Coverage delta (e.g., 91% → 94%)

7. **Epic Completion**
   - Mark epic complete
   - Wait for next epic selection

---

## 📊 Mock-First Development

### Requirements
- **Minimum dataset**: 500+ realistic caregiver records
- **Location**: `/mock/data/fullData.json`
- **Mock functions**: Place in `/lib/api/`
- **Flagging**: Mark all mock code with `// MOCK_ONLY`

### Screen Data Requirements
| Screen | Required Mock Data |
|--------|-------------------|
| Dashboard | Trend data, aggregated metrics |
| Check-ins | Date logs, risk scores, mood data |
| Forum | Anonymized posts, engagement metrics |
| Booking | Time slots, therapist availability |
| Learning | Module progress, completion status |

### Backend Integration Strategy
```javascript
// Mock function example
export async function fetchCaregivers() {
  // MOCK_ONLY - Replace with Supabase call
  return mockCaregivers;
}
```

---

## 🏗️ Technical Architecture

### Stack Requirements
- **Frontend**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS (utility-first)
- **Language**: TypeScript (strict mode)
- **Backend**: Supabase (Postgres + Edge Functions)
- **Auth**: Supabase Auth with RLS

### Code Organization
```
/lib         - Shared business logic
/utils       - Helper functions
/components  - Reusable UI components
/app         - Next.js app directory
/mock        - Mock data and utilities
```

### Naming Conventions
Follow architecture.md exactly:
- Functions: `camelCase` (e.g., `submitCheckin`)
- Components: `PascalCase` (e.g., `CheckInForm`)
- Files: `kebab-case` (e.g., `check-in-form.tsx`)

---

## 🔐 Privacy & Compliance

### Non-Negotiable Requirements
1. **FRIES-based consent** for all data collection
2. **No PII access** for leadership without explicit consent
3. **Anonymous forums** with active moderation
4. **Eligibility checks** for all therapy bookings
5. **Full compliance** with PIPEDA and PHIPA

### Data Handling Rules
- Encrypt sensitive data at rest
- Use RLS policies for data access
- Implement audit logging
- Regular privacy impact assessments

---

## 🧪 Testing Standards

### Coverage Requirements
- **Minimum**: 85% code coverage
- **Target**: 95% for critical paths

### Test Types Required
```
✅ Unit tests (component logic)
✅ Integration tests (API endpoints)
✅ E2E tests (user flows)
✅ Regression tests (after each epic)
```

### Testing Checklist
- [ ] Happy path scenarios
- [ ] Error handling
- [ ] Edge cases
- [ ] Accessibility (WCAG 2.1 AA)
- [ ] Performance benchmarks

---

## ⛔ Prohibited Actions

### Never Do These:
1. 🚫 Skip planning phase
2. 🚫 Code without approved PLAN.md
3. 🚫 Leave console.log statements
4. 🚫 Comment out code (delete instead)
5. 🚫 Create duplicate components
6. 🚫 Introduce technical debt
7. 🚫 Make assumptions about requirements

---

## 🔄 Self-Correction Protocol

### When Errors Occur:
1. **Immediate Stop**
   - Halt all work
   - Document the issue

2. **Analysis**
   ```markdown
   ## Error Report
   - What happened:
   - Root cause:
   - Impact:
   - Prevention strategy:
   ```

3. **Update Process**
   - Propose CLAUDE.md update
   - Wait for human approval
   - Apply approved changes

4. **Verification**
   - Confirm fix addresses root cause
   - Run regression tests
   - Document lessons learned

---

## 📋 Quick Reference

| Phase | Action | Wait Point |
|-------|--------|------------|
| Planning | Create PLAN.md | ✅ Human approval |
| Implementation | Build features | ❌ None |
| Testing | Run test suite | ❌ None |
| Documentation | Update coverage | ❌ None |
| Completion | Mark done | ✅ Next epic selection |

---

## 🚨 Emergency Protocols

### If Uncertain:
1. **STOP** - Don't guess or assume
2. **ASK** - Request clarification
3. **WAIT** - No action until confirmed

### Red Flags Requiring Immediate Stop:
- 🔴 Spec ambiguity
- 🔴 Security concern
- 🔴 Privacy risk
- 🔴 Architecture conflict
- 🔴 Performance degradation

---

*This document is the single source of truth for Claude's behavior on this project. Any deviation requires explicit human approval.*