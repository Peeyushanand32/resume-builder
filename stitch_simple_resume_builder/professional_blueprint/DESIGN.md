---
name: Professional Blueprint
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#434654'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#737686'
  outline-variant: '#c3c5d7'
  surface-tint: '#1353d8'
  primary: '#003fb1'
  on-primary: '#ffffff'
  primary-container: '#1a56db'
  on-primary-container: '#d4dcff'
  inverse-primary: '#b5c4ff'
  secondary: '#5c5f62'
  on-secondary: '#ffffff'
  secondary-container: '#dee0e4'
  on-secondary-container: '#606366'
  tertiary: '#42495a'
  on-tertiary: '#ffffff'
  tertiary-container: '#5a6173'
  on-tertiary-container: '#d6dcf2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b5c4ff'
  on-primary-fixed: '#00174d'
  on-primary-fixed-variant: '#003dab'
  secondary-fixed: '#e0e2e6'
  secondary-fixed-dim: '#c4c7ca'
  on-secondary-fixed: '#191c1f'
  on-secondary-fixed-variant: '#44474a'
  tertiary-fixed: '#dce2f7'
  tertiary-fixed-dim: '#c0c6db'
  on-tertiary-fixed: '#141b2b'
  on-tertiary-fixed-variant: '#404758'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is anchored in **Corporate Minimalism**, prioritizing clarity, efficiency, and perceived authority. It targets job seekers ranging from early-career professionals to executives who require a tool that feels as serious as their career ambitions. 

The aesthetic avoids unnecessary ornamentation, utilizing heavy whitespace to reduce cognitive load during the data-entry process. The emotional response should be one of "calm productivity"—the user should feel that the interface is an invisible partner helping them organize their professional history into a structured, high-impact document.

## Colors

This design system utilizes a high-trust palette dominated by **Corporate Blue (#1A56DB)**. This primary color is reserved for critical actions and brand-focused elements, ensuring it retains its communicative power.

The background uses a pure white (#FFFFFF) to maximize contrast with the text, while a hierarchy of soft grays (from #F9FAFB for surfaces to #6B7280 for secondary text) creates subtle structural separation. The tertiary color, a deep charcoal (#111827), is used for primary headings to ensure maximum legibility and a sense of permanence. Success, warning, and error states should follow standard functional patterns (Green, Amber, Red) but should be desaturated to match the professional tone.

## Typography

The design system relies exclusively on **Inter** to achieve a systematic, utilitarian aesthetic. Inter's tall x-height and neutral character make it ideal for data-heavy resume forms and high-density previews.

We use a tight typographic scale. Headlines utilize semi-bold weights with slight negative letter-spacing to appear more cohesive. Body text is kept at a comfortable 16px for general use, while 14px is reserved for metadata and input labels. Ensure that the "Preview" section of the app allows for serif alternatives (like Source Serif 4) for the resume document itself, even if the UI remains strictly sans-serif.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for the main content areas to ensure the resume building experience remains focused and centered. 

On desktop, the application typically splits into a two-pane layout: a 12-column fluid input area on the left (spanning 5-7 columns) and a fixed-aspect-ratio "Live Preview" on the right. Spacing follows an 8px base unit. Margins between logical sections (e.g., "Work Experience" vs "Education") should use `stack-lg`, while items within a section use `stack-md`. Mobile layouts reflow into a single column, prioritizing the input fields, with the preview accessible via a floating action button or toggle.

## Elevation & Depth

To maintain a clean, professional appearance, the design system avoids heavy shadows. Instead, it uses **Tonal Layers** and **Low-Contrast Outlines**.

Depth is communicated through surface color:
- **Level 0 (Background):** #F9FAFB (Soft gray to reduce eye strain).
- **Level 1 (Cards/Sections):** #FFFFFF (Pure white) with a 1px solid border in #E5E7EB.
- **Level 2 (Modals/Popovers):** #FFFFFF with a very soft, diffused ambient shadow (0px 4px 20px rgba(0, 0, 0, 0.05)) to distinguish it from the page content.

Interactive elements like buttons use a subtle color shift on hover rather than an elevation increase.

## Shapes

This design system uses **Soft** shapes. A corner radius of 4px (0.25rem) is applied to standard inputs and buttons to provide a professional, modern feel without appearing overly "bubbly" or consumer-grade. Large containers like the resume preview or dashboard cards may use 8px (0.5rem) to slightly soften the structure, but never exceed this to maintain a crisp, business-oriented alignment.

## Components

### Buttons
- **Primary:** Solid #1A56DB with white text. 4px radius. High-contrast, used for "Download" or "Save."
- **Secondary:** White background with #E5E7EB border and #111827 text. Used for "Add Entry."
- **Ghost:** No border, primary color text. Used for less frequent actions like "Tips" or "Examples."

### Input Fields
- **Default:** White background, 1px border (#D1D5DB), 4px radius. 
- **Focus:** Border changes to #1A56DB with a subtle 2px outer halo of the same color at 10% opacity.
- **Labels:** Positioned above the field in `label-md` using #374151.

### Cards
- Used to wrap major resume sections (Experience, Skills). 
- Styling: White background, 1px border (#E5E7EB), no shadow. 
- Headers inside cards should have a subtle bottom border to separate the title from the content.

### Lists & Draggables
- Since resume entries are often reordered, list items should include a "drag handle" icon in #9CA3AF. 
- When an item is being dragged, it should gain a subtle Level 2 shadow to indicate it is lifted from the stack.

### Progress Indicators
- A horizontal bar at the top of the viewport or sidebar using a #1A56DB fill on a #E5E7EB track to show "Profile Completeness."