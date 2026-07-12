import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    title: 'Fieldwork — Spatial intelligence for physical environments',
    loadComponent: () =>
      import('@quest/fieldwork-feature-home').then(
        ({ FieldworkFeatureHome }) => FieldworkFeatureHome,
      ),
  },
];
