import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    title: 'Afterlight — Foundation',
    loadComponent: () => import('./home/home').then(({ Home }) => Home),
  },
];
