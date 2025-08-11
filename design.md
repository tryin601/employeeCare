# design.md — UI/UX Design Principles

# design.md — Bayshore-Aligned Design System for Caregiver Wellbeing Web App

## 1. Purpose & Strategic Alignment  
This design system ensures consistency with **My Bayshore Care** and **One Bayshore**, reinforcing brand trust, visual familiarity, and ease-of-use for caregivers. Interfaces must reflect Bayshore’s commitment to dignity, independence and quality care

---

## 2. Design Principles

1. **Low Cognitive Load & Empathy-First UX**  
   - Wellness check-ins: ≤ 3 minutes, ideally during natural breaks. No burdening the caregiver.  
   - Interface cues (“Just 2 questions today”) based on adaptive logic.

2. **Brand Consistency**  
   - Bayshore’s dominant teal/blue palette; friendly typography; clean white-space layout across components. 
   - Use existing grid structure, spacing, button styles derived from My BayshoreCare flows.

3. **Accessibility & Inclusivity**  
   - WCAG 2.1 AA support (contrast, alt-text, keyboard nav).  
   - Support plain language consent and instructions.

4. **Modular, Familiar UI Patterns**  
   - Build on components already used in Bayshore apps: cards, sliders, form controls.  
   - Actions follow same naming/flow logic as appointment flows (e.g. “Start Check-In” vs “Schedule Appointment”).

5. **Privacy Transparency**  
   - Consent dialogs with clear language and no jargon (“Your voice is safe with us”).  
   - Avoid interruptive modals—use inline banners or embedded tooltips.

---

## 3. Design Tokens & Styles

### Colors (Updated Bayshore Brand Palette)  

| Token | Hex | Usage |
|-------|-----|-------|
| `color.primary` | #0b435b | Dark teal blue for headers, primary buttons |
| `color.secondary` | #2980b9 | Lighter blue for accents, hover states |
| `color.accent` | #e8f4f8 | Very light teal for page backgrounds |
| `color.text` | #2c3e50 | Dark slate for body text |
| `color.heading` | #0b435b | Same as primary for headings |

#### Legacy Brand Colors (Deprecated)
| Token | Hex | Usage |
|-------|-----|-------|
| ~~`color.brand.default`~~ | ~~#0081A2~~ | ~~Replaced by color.primary~~ |
| ~~`color.brand.dark`~~    | ~~#005072~~ | ~~Replaced by color.secondary~~ |
| ~~`color.brand.light`~~   | ~~#C8EEFA~~ | ~~Replaced by color.accent~~ |

#### Interactive  
| Token | Hex | Usage |
|-------|-----|-------|
| `color.interactive.default`  | #0070C4 | Default interactive blue |
| `color.interactive.hover`    | #004F84 | Link/button hover |
| `color.interactive.disabled` | #80B7E1 | Disabled interactive elements |
| `color.interactive.focus`    | #FEBA35 | Focus outline / highlight |
| `color.interactive.error`          | #EC040B | Error (primary) |
| `color.interactive.error.hover`    | #BA0000 | Error hover |
| `color.interactive.error.disabled` | #F58185 | Disabled error |

#### Semantic / Status  
| Group | Token | Hex |
|-------|-------|-----|
| **Info** | `color.info.default` | #004A8F |
|  | `color.info.light` | #AAC9E7 |
|  | `color.info.dark` | #003B70 |
|  | `color.info.background` | #EFF8FF |
| **Warning** | `color.warning.default` | #F9CE2D |
|  | `color.warning.light` | #FFEAB6 |
|  | `color.warning.dark` | #BF8D23 |
|  | `color.warning.background` | #FFF6E5 |
| **Emergency** | `color.emergency.default` | #DA291C |
|  | `color.emergency.light` | #FBD1CE |
|  | `color.emergency.dark` | #A91A10 |
|  | `color.emergency.background` | #FFF1F2 |
| **Success** | `color.success.default` | #006F4C |
|  | `color.success.light` | #CCE4DC |
|  | `color.success.dark` | #00563A |
|  | `color.success.background` | #EEF9F3 |
| **Critical** | `color.critical` | #171D23 |

#### Greyscale (Primary text and UI colors)
| Token | Hex | CSS Class | Usage |
|-------|-----|-----------|-------|
| `color.greyscale.white` | #FFFFFF | `text-white`, `bg-white` | White backgrounds, inverted text |
| `color.greyscale.50` | #F8F9FA | `text-greyscale-50`, `bg-greyscale-50` | Light backgrounds |
| `color.greyscale.100` | #F1F1F1 | `text-greyscale-100`, `bg-greyscale-100` | Very light backgrounds |
| `color.greyscale.200` | #DCDCDC | `text-greyscale-200`, `bg-greyscale-200` | Borders, light UI elements |
| `color.greyscale.300` | #C6C6C6 | `text-greyscale-300`, `bg-greyscale-300` | Toggle switches OFF state |
| `color.greyscale.400` | #ADADAD | `text-greyscale-400`, `bg-greyscale-400` | Placeholder text |
| `color.greyscale.600` | #858585 | `text-greyscale-600`, `bg-greyscale-600` | Secondary text |
| `color.greyscale.700` | #666666 | `text-greyscale-700`, `bg-greyscale-700` | Body text, descriptions |
| `color.greyscale.black` | #333333 | `text-greyscale-black`, `bg-greyscale-black` | **Primary text, headings** |

> **CRITICAL**: Always use `greyscale-*` tokens instead of generic `gray-*` colors. This ensures brand consistency across all components.

> **Contrast:** All default text colours meet or exceed 4.5:1 contrast on their intended backgrounds.

#### Semantic mapping
```jsonc
{
  "color": {
    "bg": { "surface": "#FFFFFF", "elevated": "#F8FAFC"},
    "fg": { "default": "#0F172A", "muted": "#475569", "inverse": "#FFFFFF"},
    "accent": { "default": "#0081A2", "hover": "#006C8B"},
    "state": { "info": "#0EA5E9", "success": "#10B981", "warning": "#F59E0B", "danger": "#EF4444"}
  }
}
```

### Typography (Updated for Bayshore Web Standards)
| Element | Font | Size | Weight | Line Height | Usage |
|---------|------|-----:|-------:|-----------:|-------|
| Display 1 | Bree Serif | 64px | 400 | 72px | Hero headlines only |
| Display 3 | Bree Serif | 44px | 400 | 52px | Large section titles |
| **H1** | **Open Sans** | **24px** | **600** | **32px** | **Page titles, main headings** |
| **H2** | **Open Sans** | **20px** | **600** | **28px** | **Section headings** |
| **H3** | **Open Sans** | **18px** | **600** | **26px** | **Subsection headings** |
| **H4** | **Open Sans** | **16px** | **600** | **24px** | **Component titles** |
| **Body Large** | **Open Sans** | **16px** | **400** | **24px** | **Primary body text, descriptions** |
| **Body Medium** | **Open Sans** | **14px** | **400** | **20px** | **Secondary text, warnings** |
| **Caption** | **Open Sans** | **12px** | **600** | **16px** | **Labels, small badges** |
| **Button Large** | **Open Sans** | **16px** | **700** | **24px** | **Primary action buttons** |
| **Button Small** | **Open Sans** | **14px** | **700** | **20px** | **Secondary buttons** |

> **IMPORTANT**: All new implementations must use these updated typography specifications. The previous larger font sizes (44px H1, 40px H2, 32px H3) are deprecated and should not be used in new components.

### Typography Implementation Rules
1. **Always use inline styles** for typography to ensure exact specifications: `style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}`
2. **No deviation** from specified font sizes - use exact pixel values as defined
3. **Consistent color tokens** - use `text-greyscale-black`, `text-greyscale-700`, `text-greyscale-600` instead of generic gray colors
4. **Match established patterns** from Privacy page implementation

### Spacing & Layout
- **8 px base grid** (4,8,16,24,32,40).  
- **Grid:** 12‑column, 24 px gutters.  
- **Breakpoints:** 640 / 768 / 1024 / 1280 / 1440.

---

## 4. Core Components

### Buttons  
- **Primary**: Solid teal (#0051A2) with white text. Hover slightly darker.  
- **Secondary**: Outline style in teal-green.  
- **Disabled**: 50% opacity, no-gesture cursor.
- **States**: hover, active, focus outline, disabled

### Inputs & Sliders  
- Label above each input. Soft grey placeholder.  
- Mood/fatigue sliders: parity with Bayshore interface precision.  
- Error states: red border + inline validation message.

### Cards & Panels  
- White background on card, rounded corners, subtle shadow.  
- Use for survey summaries, recommendation modules, forum posts.  
- Standard padding 16px, global margin 24px. Consistent sizing.

### Alert Banners  
- In-app informational banner: Teal background, icon + short message displayed at top.  
- Auto-dismiss after 5s for non-critical alerts; manual close for critical warnings.

---

## 5. Screen Flow Examples

### Self-Check-In Flow  
1. Dashboard shows inline “Wellness Check” card: one progress bar or single slider prompt.  
2. Complete 2–3 questions: mood → fatigue → optional short burnout scale.  
3. Summary/Recommendation screen: shows risk bucket and a coping tip or peer support option.

### Leadership Dashboard  
- Cohort risk trend chart with filters (role, region).  
- Alerts banner if thresholds breached.  
- Clickable anonymized cohort cards → drill into trend view (no personal data).

### Peer Forum  
- Minimal textbox UI: prompt “Share only what you're comfortable with.”  
- Moderator badge UI, masked IDs, clearly visible community guidelines.

---

## 6. Accessibility & Privacy Standards

- Contrast threshold ≥ 4.5:1 for text on backgrounds.  
- All interactive elements must support keyboard navigation and focus styles.  
- Alt-text for service icons/images.  
- Consent text written in plain English. French language support in future.  
- UI design reflects Bayshore’s client rights and privacy-first ethos. 
---

## 7. Micro-Interaction & Adaptive UI

- Embed wellness check-in widgets non-intrusively into shift summaries or logout screens.  
- Adaptive prompting frequency: caregivers in low-risk buckets receive fewer check-ins.  
- Skip button allows defer, with simple “maybe later” action.

---

## 8. Prototyping & Testing Guidelines

- Build interactive Figma flows for check-in, dashboard, peer forum.  
- Usability targets: ≤ 3 minute check-in; ≥ 90% users complete without assistance.  
- Test visual consistency with My BayshoreCare app across devices.  
- Gather caregiver feedback on perceived tool benefit vs. burden.

---

## 9. Documentation & Design Governance

- Maintain reusable component library: buttons, cards, form elements mapped to tokens.  
- Version control via `design_tokens.json` in repo.  
- Regular quarterly review to align with Bayshore’s evolving brand standards.  
- Design Owner to vet any new style changes for consistency.

---

## 10. Strict Adherence Requirements

**CRITICAL: All future implementations MUST strictly follow these specifications**

### Mandatory Typography Implementation
```typescript
// REQUIRED: Always use these exact inline styles
<h1 style={{ fontSize: '24px', lineHeight: '32px', fontWeight: 600 }}>
<h2 style={{ fontSize: '20px', lineHeight: '28px', fontWeight: 600 }}>
<h3 style={{ fontSize: '18px', lineHeight: '26px', fontWeight: 600 }}>
<h4 style={{ fontSize: '16px', lineHeight: '24px', fontWeight: 600 }}>
<p style={{ fontSize: '16px', lineHeight: '24px' }}> // Body Large
<p style={{ fontSize: '14px', lineHeight: '20px' }}> // Body Medium  
<span style={{ fontSize: '12px', lineHeight: '16px' }}> // Caption
```

### Mandatory Color Implementation
```typescript
// REQUIRED: Always use new brand colors
className="text-heading"          // #0b4873 for headings
className="text-primary"          // #004e78 for buttons, links  
className="text-secondary"        // #0c6c9c for accents
className="text-slate"            // #2e4057 for body text
className="bg-accent"             // #e9f4f7 for page backgrounds

// CSS Custom Properties
style={{ color: 'var(--heading-colour)' }}     // #0b4873
style={{ color: 'var(--primary-colour)' }}     // #004e78  
style={{ color: 'var(--secondary-colour)' }}   // #0c6c9c
style={{ color: 'var(--text-colour)' }}        // #2e4057
style={{ backgroundColor: 'var(--accent-colour)' }} // #e9f4f7

// Legacy tokens (deprecated)
className="text-greyscale-black"    // Use text-heading instead
className="text-greyscale-700"      // Use text-slate instead  
className="text-greyscale-600"      // Use text-slate instead
className="bg-greyscale-50"         // Use bg-accent instead
className="border-greyscale-200"    // Update to match new palette
```

### Implementation Standards
1. **No CSS classes for typography** - Always use inline styles to ensure exact pixel values
2. **No generic gray colors** - Always use greyscale-* tokens for brand consistency  
3. **Consistent with Privacy page** - Use Privacy page as the reference implementation
4. **Exact font specifications** - No approximations or substitutions allowed
5. **Bayshore logo usage** - Always use official Bayshore HealthCare logo in headers

### Logo Implementation
```typescript
// Header logo usage - optimized for header fit
<img 
  src="/bayshore-logo.png" 
  alt="Bayshore HealthCare" 
  className="h-8 w-auto"  // Navigation header (32px height)
/>

<img 
  src="/bayshore-logo.png" 
  alt="Bayshore HealthCare" 
  className="h-12 w-auto"  // Login page (48px height)
/>
```

**Note**: The official Bayshore HealthCare logo is implemented using `/public/bayshore-logo.png`. Header logo is sized to h-8 (32px) with original aspect ratio maintained.

---

## 11. Quick Design Checklist

- [ ] UI colour tokens match Bayshore teal / green palette.  
- [ ] Layout and flows mirror My BayshoreCare/One Bayshore interface.  
- [ ] Survey & input flows minimize clicks and time.  
- [ ] Optimal contrast and accessibility maintained.  
- [ ] Inline nudges replace disruptive modal pop-ups.  
- [ ] **Typography uses exact inline styles from specifications above**
- [ ] **All gray-* colors replaced with greyscale-* tokens**  
- [ ] Plain-language privacy & consent messaging.  
- [ ] Component library versioned and documented.

---

