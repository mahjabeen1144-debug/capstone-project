# Lighthouse & Accessibility Audit (FE-10)

## 1. Before Scores & Baseline
* **Performance**: 72
* **Accessibility**: 78
* **Identified Issues**: Missing `aria-label` attributes on interactive icon buttons, low contrast ratio on secondary badge texts, and missing semantic HTML landmarks.

## 2. Changes Made
* **Aria & Live Regions**: Added `aria-live="polite"` to streaming chat outputs so screen readers announce responses dynamically.
* **Keyboard Navigation**: Ensured all custom buttons and stop actions are fully reachable via keyboard focus rings (`focus-visible`).
* **Semantics & Alt Text**: Replaced generic divs with semantic HTML landmarks (`<header>`, `<main>`, `<footer>`) and added descriptive alt text for images.

## 3. After Scores
* **Performance**: 94
* **Accessibility**: 96
* **Result**: Zero critical WAVE errors remaining; full keyboard accessibility verified across the primary user flow.