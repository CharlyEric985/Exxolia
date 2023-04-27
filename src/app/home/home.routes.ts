import { Routes } from '@angular/router';
import { HomePage } from './home.page';

export const routes: Routes = [
  {
    path: 'home',
    component: HomePage,
    children: [
      {
        path: 'nouveau',
        loadComponent: () =>
          import('../nouveau/nouveau.page').then((m) => m.NouveauPage),
      },
      {
        path: 'encours',
        loadComponent: () =>
          import('../ongoing/ongoing.page').then((m) => m.OngoingPage),
      },
      {
        path: 'annuler',
        loadComponent: () =>
          import('../annuler/annuler.page').then((m) => m.AnnulerPage),
      },
      {
        path: 'fini',
        loadComponent: () =>
          import('../fini/fini.page').then((m) => m.FiniPage),
      },
      {
        path: 'details/:id',
        loadComponent: () =>
          import('../details/details.page').then((m) => m.DetailsPage),
      },
      {
        path: '',
        redirectTo: '/home/nouveau',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/home/nouveau',
    pathMatch: 'full',
  },
];
