# Quest implementation rules

## Purpose

This repository contains three visually unrelated portfolio websites—Morrow,
Fieldwork, and Afterlight—plus a minimal portfolio hub. All applications must remain
independently buildable and deployable.

## Architecture and brand isolation

Share engineering infrastructure, not visual identity. Never import one brand from
another. Shared libraries may contain only visually neutral accessibility, platform,
testing, analytics, image-loading, type, or lifecycle utilities. Do not introduce a
cross-brand component library, page framework, hero, card, navigation, section
wrapper, visual token set, or animation preset. The portfolio hub must not import
brand UI. Inspect the existing project graph, tags, and dependencies before adding a
dependency or abstraction.

## Angular conventions

Use standalone components, strict TypeScript, route-level lazy loading,
`ChangeDetectionStrategy.OnPush`, signals for local/derived state, `input()`,
`output()`, `computed()`, and modern control flow (`@if`, `@for`, `@switch`).
Use typed reactive forms when needed. Avoid NgModules unless tooling requires them,
deprecated structural directives, unnecessary RxJS state, undocumented `any`,
`::ng-deep`, and component-library frameworks.

## Accessibility

Target WCAG 2.2 AA. Preserve semantic landmarks, skip links, keyboard operation,
visible focus, logical headings, accurate titles, accessible relationships, and
sufficient contrast. Preserve reduced-motion support whenever adding or changing
motion; reduced motion must retain all content and functionality. Manually review
keyboard and responsive behavior in addition to automated tests.

## Testing and validation

Add meaningful Vitest coverage for behavior and Playwright coverage for critical
flows. Avoid brittle visual snapshots. Before handoff, run the relevant subset and,
for foundation-wide changes, `npm run validate`. Builds, lint, tests, Storybook, and
format checks must be reported accurately; never claim an unrun command passed.

## Creative quality bar

This repository contains expressive portfolio work intended to compete at an award-site level.

Future implementations must not default to conventional marketing-page composition. Every brand should establish its own art direction, typography, layout behavior, media treatment, and interaction language.

Reusable engineering is encouraged only where it remains invisible to the final visual identity.

A solution is not complete merely because it is functional, accessible, and technically correct. It must also be visually distinctive, art-directed, memorable, and appropriate to the brand.

When a direction feels generic, safe, repetitive, template-derived, or visually flat, replace it rather than polishing it.

## Working practice

Remove generator demos and unused starter code. Do not let foundation placeholders
become a generic template. Prefer expressive fit within each brand over visible reuse,
while maintaining performance, responsiveness, accessibility, and maintainability.
