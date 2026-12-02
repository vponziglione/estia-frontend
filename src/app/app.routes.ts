import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: '',
    loadComponent: () => import('./core/layout/layout').then((m) => m.LayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'trattative',
        loadComponent: () =>
          import('./features/trattative/trattative-list/trattative-list').then(
            (m) => m.TrattativeListComponent,
          ),
      },
      {
        path: 'trattative/nuova',
        loadComponent: () =>
          import('./features/trattative/trattativa-form/trattativa-form').then(
            (m) => m.TrattativaFormComponent,
          ),
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'contatti',
        loadComponent: () =>
          import('./features/contatti/contatti-list/contatti-list').then(
            (m) => m.ContattiListComponent,
          ),
      },
      {
        path: 'contatti/nuovo',
        loadComponent: () =>
          import('./features/contatti/contatto-form/contatto-form').then(
            (m) => m.ContattoFormComponent,
          ),
      },
      {
        path: 'contatti/:id/modifica',
        loadComponent: () =>
          import('./features/contatti/contatto-form/contatto-form').then(
            (m) => m.ContattoFormComponent,
          ),
      },
      {
        path: 'contatti/:id',
        loadComponent: () =>
          import('./features/contatti/contatto-dettaglio/contatto-dettaglio').then(
            (m) => m.ContattoDettaglioComponent,
          ),
      },
      {
        path: 'immobili',
        loadComponent: () =>
          import('./features/immobili/immobili-list/immobili-list').then(
            (m) => m.ImmobiliListComponent,
          ),
      },
      {
        path: 'immobili/nuovo',
        loadComponent: () =>
          import('./features/immobili/immobile-form/immobile-form').then(
            (m) => m.ImmobileFormComponent,
          ),
      },
      {
        path: 'immobili/:id/modifica',
        loadComponent: () =>
          import('./features/immobili/immobile-form/immobile-form').then(
            (m) => m.ImmobileFormComponent,
          ),
      },
      {
        path: 'matching',
        loadComponent: () =>
          import('./features/matching/matching').then((m) => m.MatchingComponent),
      },
      {
        path: 'immobili/:id',
        loadComponent: () =>
          import('./features/immobili/immobile-dettaglio/immobile-dettaglio').then(
            (m) => m.ImmobileDettaglioComponent,
          ),
      },
      {
        path: 'calendario',
        loadComponent: () =>
          import('./features/calendario/calendario').then((m) => m.CalendarioComponent),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
];
