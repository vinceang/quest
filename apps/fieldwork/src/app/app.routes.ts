import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    title: 'Fieldwork — Foundation',
    loadComponent: () => import('./home/home').then(({ Home }) => Home),
  },
];
