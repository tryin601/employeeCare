# PLAN.md Approval Workflow

This document describes the manual approval workflow for PLAN.md files as required by CLAUDE.md.

## Overview

The approval system ensures that no implementation work begins until a PLAN.md has been reviewed and approved. This is a **manual process** that relies on developer discipline and clear documentation.

## Directory Structure

```
/plans/
  /approved/              # Approval records
    epic-001-approval.json
  epic-001-PLAN.md       # Plan files
  epic-002-PLAN.md
  TEMPLATE-PLAN.md       # Template for new plans
```

## Workflow Steps

### 1. Create a PLAN.md

When starting a new epic:

1. Copy the template: `cp plans/TEMPLATE-PLAN.md plans/epic-XXX-PLAN.md`
2. Fill out all sections according to CLAUDE.md requirements
3. Ensure the plan includes:
   - Objectives & scope
   - Task breakdown
   - Dependencies mapping
   - Acceptance criteria
   - Test strategy

### 2. Check Approval Status

Before starting any work, check if a plan is approved:

```bash
# Check all plans
npm run check-plan

# Check specific plan
npm run check-plan epic-001
```

### 3. Approve a Plan

After reviewing a PLAN.md:

```bash
npm run approve-plan epic-001
```

This creates an approval record in `/plans/approved/` with:
- Epic ID
- Approval timestamp
- Approver name
- File checksum (to detect changes)

### 4. Implementation

**⚠️ IMPORTANT**: Only begin implementation AFTER approval!

The approval system will:
- ✅ Track which plans are approved
- ✅ Detect if a plan was modified after approval
- ✅ Show clear status for all plans

### 5. Handling Changes

If you need to modify an approved PLAN.md:

1. Make the changes to the PLAN.md file
2. The system will detect the plan is now "outdated"
3. Re-approve the plan: `npm run approve-plan epic-001`

## Commands Reference

| Command | Description |
|---------|-------------|
| `npm run check-plan` | List all plans and their approval status |
| `npm run check-plan epic-001` | Check specific plan status |
| `npm run approve-plan epic-001` | Approve a plan for implementation |

## Approval Record Format

Approval records are stored as JSON files:

```json
{
  "epicId": "epic-001",
  "approvedAt": "2024-01-01T12:00:00.000Z",
  "approvedBy": "username",
  "planFile": "epic-001-PLAN.md",
  "checksum": "a1b2c3d4..."
}
```

## Best Practices

1. **Always check before coding**: Run `npm run check-plan` before starting work
2. **Keep plans updated**: If requirements change, update the PLAN.md and re-approve
3. **One epic at a time**: Focus on completing one epic before starting another
4. **Document thoroughly**: Ensure PLAN.md files are comprehensive

## Enforcement

This is a **manual system** that relies on:
- Developer discipline
- Code review processes
- Clear documentation
- Regular status checks

Remember: **No coding without an approved PLAN.md!**