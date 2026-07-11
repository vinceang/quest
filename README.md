# Quest

An Nx monorepo foundation for four independently deployable Angular websites: three
expressive portfolio projects and a minimal future portfolio index.

## Applications

| App           | Purpose                                | Run                        |
| ------------- | -------------------------------------- | -------------------------- |
| Morrow        | Architectural home-fragrance ecommerce | `npm run start:morrow`     |
| Fieldwork     | Spatial-intelligence SaaS marketing    | `npm run start:fieldwork`  |
| Afterlight    | Nighttime art festival experience      | `npm run start:afterlight` |
| Portfolio Hub | Future collection index                | `npm run start:portfolio`  |

## Architecture

Each brand owns its shell, features, UI, content, and design tokens. Shared libraries
contain only visually neutral engineering utilities. ESLint-enforced Nx tags prevent
cross-brand imports. See [monorepo architecture](docs/architecture/monorepo-architecture.md)
and [dependency boundaries](docs/architecture/dependency-boundaries.md).

## Setup

Requires the Node version in `.nvmrc` or a compatible current Node release.

```sh
npm ci
npm run start:fieldwork
```

## Commands

```sh
npm run build                 # all four applications
npx nx build morrow           # one application
npm test                      # Vitest across the workspace
npm run lint
npm run format:check
npm run e2e                   # Playwright smoke tests
npm run storybook:build       # all three isolated Storybooks
npx nx storybook morrow-ui    # one brand Storybook
npm run graph                 # inspect the Nx project graph
npm run validate              # clean full validation
```

## Brand boundary

Share engineering infrastructure, not visual identity. Brands must not share visible
components, layout systems, tokens, typography, navigation, decorative treatments, or
motion choreography. The portfolio hub also cannot import brand UI directly.

## Status

Foundation only: workspace structure, boundaries, placeholder tokens, accessible app
shells, isolated Storybooks, tests, and CI. The placeholder UI is deliberately
skeletal and is not approved art direction.

## Planned implementation sequence

1. Monorepo foundation
2. Fieldwork art-direction prototype
3. Fieldwork critique and revision
4. Fieldwork full implementation
5. Morrow art-direction prototype and implementation
6. Afterlight art-direction prototype and implementation
7. Portfolio hub
8. Independent deployment
9. Final accessibility, performance, and case-study work
