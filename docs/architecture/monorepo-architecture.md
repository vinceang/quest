# Monorepo architecture

Four standalone Angular applications live in `apps/`. Brand-owned libraries live
under `libs/<brand>/`; visually neutral infrastructure lives under `libs/shared/`.
Routes are lazy-loaded and every app owns its stylesheet, public assets, title, and
deployment artifact.

The workspace uses separate Storybook targets for each brand UI library. This is the
simplest reliable arrangement that loads only that brand's tokens and prevents a
composed preview from implying a shared visual system.

The initial components and token values are architectural proofs. They are not a
design direction and should be replaced during brand art direction.
