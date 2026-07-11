import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    title: 'Portfolio Hub — Foundation',
    loadComponent: () => import('./home/home').then(({ Home }) => Home),
  },
];
