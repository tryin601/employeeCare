# Design Consistency Checklist

## **MANDATORY: Use this checklist before adding any new page or component**

This checklist ensures strict adherence to `design.md`, `PRD.md`, and `architecture.md` across all pages.

## ✅ Page Structure Requirements

### 1. **Standard Page Wrapper** (REQUIRED)
- [ ] Use `<PageWrapper>` component for ALL pages
- [ ] Set correct `currentPage` prop (`'home' | 'privacy' | 'leadership' | 'transparency'`)
- [ ] Set correct `background` prop (`'branded' | 'neutral'`)
- [ ] Set `showBreadcrumb={true}` for non-home pages

**Example:**
```tsx
<PageWrapper currentPage="privacy" showBreadcrumb={true} background="neutral">
```

### 2. **Navigation Component** (AUTOMATIC)
- [ ] Navigation is handled automatically by PageWrapper
- [ ] Never create custom navigation - always use the standardized Navigation component

### 3. **Content Structure** (REQUIRED)
- [ ] Use `max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8` for main content container
- [ ] Follow consistent spacing patterns using design.md 8px grid system

## ✅ Typography Requirements (design.md Section 3.2)

### Headers (MANDATORY)
- [ ] **H1**: Use `text-h1` class (44px/700/52px line-height)
- [ ] **H2**: Use `text-h2` class (40px/700/48px line-height)  
- [ ] **H3**: Use `text-h3` class (32px/700/40px line-height)
- [ ] **Never use** `text-3xl`, `text-2xl`, `text-xl` for headers

### Body Text
- [ ] Use `text-greyscale-black` for primary text
- [ ] Use `text-greyscale-700` for secondary text
- [ ] Use `text-greyscale-600` for muted text

## ✅ Color System Requirements (design.md Section 3.1)

### Greyscale Colors (MANDATORY)
- [ ] **Never use generic colors**: `text-gray-*`, `bg-gray-*`, `border-gray-*`
- [ ] **Always use greyscale tokens**: 
  - `text-greyscale-black` (#333333)
  - `text-greyscale-700` (#666666)
  - `text-greyscale-600` (#858585)
  - `bg-greyscale-100` (#F1F1F1)
  - `bg-greyscale-50` (#F8F9FA)
  - `border-greyscale-200` (#DCDCDC)

### Semantic Colors (MANDATORY)
- [ ] **Info**: `bg-info-background`, `text-info-dark`, `border-info-light`
- [ ] **Success**: `bg-success-background`, `text-success-dark`, `border-success-light`
- [ ] **Warning**: `bg-warning-background`, `text-warning-dark`, `border-warning-light`
- [ ] **Emergency**: `bg-emergency-background`, `text-emergency-dark`, `border-emergency-light`

### Brand Colors
- [ ] **Primary Brand**: `text-brand` (#0081A2)
- [ ] **Interactive**: `text-interactive-*` for links and buttons

## ✅ Component Usage Requirements

### Buttons (MANDATORY)
- [ ] Use `<Button>` component from `@/components/ui/Button`
- [ ] Never use raw `<button>` elements with custom classes
- [ ] Use correct variants: `primary`, `secondary`, `ghost`, `destructive`
- [ ] Use correct sizes: `sm`, `md`, `lg`

### Cards (RECOMMENDED)
- [ ] Use `<Card>` and `<CardContent>` components when appropriate
- [ ] Consistent styling across all card elements

## ✅ Layout Requirements

### Spacing (design.md Section 3.3)
- [ ] Use 8px base grid system spacing classes
- [ ] Consistent padding and margins across components
- [ ] Use `space-x-*` and `space-y-*` for consistent spacing

### Responsive Design
- [ ] Test on mobile (`sm:`), tablet (`md:`), desktop (`lg:`, `xl:`)
- [ ] Ensure consistent experience across all breakpoints

## ✅ Privacy & Accessibility

### Status Indicators
- [ ] Use consistent privacy status indicators with correct colors
- [ ] Include emoji icons for visual hierarchy (🛡️, 🚨, ⚠️, ✅)

### Contrast Compliance
- [ ] All text meets WCAG 2.1 AA standards
- [ ] Test with design.md approved color combinations

## ✅ Pre-Commit Checklist

### Development Tests
- [ ] Run `npm run lint` - no errors
- [ ] Run `npm run typecheck` - no errors  
- [ ] Run `npm run build` - successful build
- [ ] Test in browser - no console errors

### Design Validation
- [ ] Compare with existing pages (Home, Privacy) for consistency
- [ ] Verify typography matches design.md exactly
- [ ] Verify colors use only approved tokens
- [ ] Verify PageWrapper and Navigation components are used

### Cross-Page Consistency
- [ ] Navigation works consistently across all pages
- [ ] Header sizes and spacing match other pages
- [ ] Color usage is consistent with design system
- [ ] Interactive elements behave consistently

## 🚫 Common Violations to Avoid

### Typography Violations
- ❌ Using `text-3xl`, `text-2xl` instead of `text-h1`, `text-h2`
- ❌ Using generic font sizes instead of design.md classes
- ❌ Inconsistent header hierarchy

### Color Violations  
- ❌ Using `gray-*` instead of `greyscale-*` tokens
- ❌ Using hardcoded colors instead of semantic tokens
- ❌ Using non-approved color combinations

### Component Violations
- ❌ Creating custom navigation instead of using Navigation component
- ❌ Not using PageWrapper for page structure
- ❌ Using raw HTML buttons instead of Button component

### Layout Violations
- ❌ Inconsistent spacing not based on 8px grid
- ❌ Different page structures across pages
- ❌ Missing responsive design considerations

## 📋 Page-Specific Requirements

### Home Page (`/`)
- Background: `branded` (gradient)
- Current page: `home`
- No breadcrumb

### Privacy Pages (`/privacy`, `/privacy/transparency`)
- Background: `neutral` (greyscale-100)
- Current page: `privacy` or `transparency`
- Show breadcrumb

### Leadership Page (`/leadership`)  
- Background: `neutral` (greyscale-100)
- Current page: `leadership`
- Show breadcrumb
- Include analytics status indicators

---

## 🎯 Success Criteria

**A page is design-compliant when:**
1. It uses PageWrapper with correct props
2. All typography uses design.md classes (text-h1, text-h2, etc.)
3. All colors use approved greyscale and semantic tokens
4. It looks visually consistent with existing pages
5. It passes all lint, typecheck, and build tests
6. Navigation and interactions work consistently

**Before any page goes live, verify it meets ALL requirements above.**