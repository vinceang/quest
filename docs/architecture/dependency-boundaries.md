# Dependency boundaries

Nx tags enforce the rule “share engineering infrastructure, not visual identity.”

- Brand projects may import only their own brand and `scope:shared`.
- The portfolio hub may import only portfolio-owned and shared projects.
- Shared projects may import only shared projects.
- Brand-facing UI, tokens, layouts, and motion choreography remain brand-local.

The constraints live in `eslint.config.mjs`. To verify the guard, temporarily import
`@quest/fieldwork-ui` from a Morrow source file and run `npx nx lint morrow`; ESLint
reports an `@nx/enforce-module-boundaries` violation. The repository intentionally
contains no invalid import.
