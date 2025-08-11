# PLAN.md Template - [Epic ID]: [Epic Name]
*Version 1.0 - Specification Compliance Required*

## 📋 Mandatory Specification References

### PRD.md Compliance
- **Epic Reference**: [PRD.md Epic ID and Section]
- **Objectives**: [Copy exact objectives from PRD.md]
- **OKRs/Metrics**: [Copy exact metrics from PRD.md]
- **Acceptance Criteria**: [Copy exact criteria from PRD.md]
- **Out-of-Scope**: [Copy exact out-of-scope items from PRD.md]

### design.md Compliance
- **Color Palette**: [Specify which design.md color tokens will be used]
- **Typography**: [Specify which design.md font specifications apply]
- **Components**: [Reference specific design.md Section 4 components]
- **Layout/Spacing**: [Confirm 8px grid system and spacing approach]
- **Accessibility**: [Reference design.md Section 6 requirements]

### architecture.md Compliance
- **Code Organization**: [Reference architecture.md Section 3.1 structure]
- **API Contracts**: [Reference architecture.md Section 6.1 endpoints if applicable]
- **Security Requirements**: [Reference architecture.md Section 5 if applicable]
- **Performance Standards**: [Reference architecture.md Section 4 if applicable]

## 🎯 Implementation Plan

### Phase 1: [Component/Feature Name]
**PRD.md Reference**: [Section]
**design.md Reference**: [Section]  
**architecture.md Reference**: [Section]

**Tasks**:
- [ ] [Specific implementation task]
- [ ] [Another specific task]

**Acceptance Criteria**:
- [ ] [Criteria from PRD.md]
- [ ] [Design compliance verified]
- [ ] [Architecture compliance verified]

### Phase 2: [Next Component/Feature]
**PRD.md Reference**: [Section]
**design.md Reference**: [Section]
**architecture.md Reference**: [Section]

**Tasks**:
- [ ] [Specific implementation task]
- [ ] [Another specific task]

**Acceptance Criteria**:
- [ ] [Criteria from PRD.md]
- [ ] [Design compliance verified]
- [ ] [Architecture compliance verified]

## 🔍 Specification Compliance Validation

### Design System Checklist
- [ ] Colors match design.md Bayshore palette exactly
- [ ] Typography uses Open Sans/Bree Serif per design.md Section 3.2
- [ ] Components follow design.md Section 4 specifications
- [ ] 8px base grid system implemented per design.md Section 3.3
- [ ] WCAG 2.1 AA accessibility requirements met per design.md Section 6

### Technical Architecture Checklist
- [ ] Folder structure aligns with architecture.md Section 3.1
- [ ] API contracts follow architecture.md Section 6.1 specifications
- [ ] Security requirements implemented per architecture.md Section 5
- [ ] Performance standards met per architecture.md Section 4

### Product Requirements Checklist
- [ ] Feature scope strictly within PRD.md epic boundaries
- [ ] All acceptance criteria explicitly addressed
- [ ] OKRs/metrics tracking implemented
- [ ] Out-of-scope items avoided (no feature creep)

## 🧪 Testing Strategy

### Required Tests
- [ ] Unit tests for component logic
- [ ] Integration tests for API endpoints (if applicable)
- [ ] Accessibility tests (WCAG 2.1 AA compliance)
- [ ] Visual regression tests against design.md specifications
- [ ] Performance tests against architecture.md benchmarks

### Quality Gates
- [ ] 85%+ code coverage minimum
- [ ] ESLint passes with zero warnings
- [ ] TypeScript compilation successful
- [ ] Lighthouse accessibility score ≥ 95
- [ ] Design review approval obtained

## 📊 Mock Data Requirements
*Per CLAUDE.md Section: Mock-First Development*

### Dataset Requirements
- **Minimum Records**: [Number per CLAUDE.md requirements]
- **Location**: `/mock/data/[filename].json`
- **Mock Functions**: `/lib/api/[mock-functions].ts`
- **Flagging**: All mock code marked with `// MOCK_ONLY`

### Mock Function Specifications
```typescript
// Example matching architecture.md Section 6.1
export async function [functionName]() {
  // MOCK_ONLY - Replace with Supabase call
  // architecture.md Section 6.1 - [endpoint reference]
  return [mockData];
}
```

## ⚠️ Risk Assessment & Mitigation

### Specification Compliance Risks
- **Risk**: [Potential deviation from specs]
- **Mitigation**: [How to prevent/address]

### Technical Implementation Risks
- **Risk**: [Technical challenge]
- **Mitigation**: [Technical approach]

## 🚀 Success Criteria

### PRD.md Success Metrics
- [ ] [Exact OKR/metric from PRD.md]
- [ ] [Another metric from PRD.md]

### design.md Compliance Verification
- [ ] Visual design matches Bayshore brand guidelines
- [ ] All components follow design.md specifications
- [ ] Accessibility standards met

### architecture.md Technical Standards
- [ ] Code organization follows architecture.md structure
- [ ] Performance benchmarks achieved
- [ ] Security requirements implemented

## 📝 Documentation Deliverables

- [ ] Component documentation with prop interfaces
- [ ] API endpoint documentation (if applicable)
- [ ] User flow documentation
- [ ] Accessibility features documentation
- [ ] Specification compliance verification

---

## ✅ Pre-Implementation Approval

**Human Reviewer**: [Name]
**Approval Date**: [Date]
**Specification Compliance Verified**: [ ] Yes / [ ] No
**Additional Notes**: [Any specific guidance or modifications]

---

## 🚨 Emergency Stop Conditions

**Halt implementation immediately if:**
- 🔴 Specification ambiguity discovered
- 🔴 Security concern identified
- 🔴 Privacy risk detected
- 🔴 Architecture conflict found
- 🔴 Performance degradation measured

---

*This PLAN.md template ensures strict adherence to PRD.md, design.md, and architecture.md. ALL sections must be completed before implementation begins.*