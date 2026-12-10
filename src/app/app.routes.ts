import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/home-page/home-page.component').then((m) => m.HomePage),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login-page/login-page.component').then((m) => m.LoginPage),
  },
  {
    path: 'wods/:id',
    loadComponent: () =>
      import('./pages/wod-detail-page/wod-detail-page.component').then((m) => m.WodDetailPage),
  },
  {
    path: 'wods',
    loadComponent: () => import('./pages/wod-page/wod-page.component').then((m) => m.WodPage),
  },

  {
    path: 'favorites',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/favorites-page/favorites.routes').then((m) => m.FAVORITES_ROUTES),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about-page/about-page.component').then((m) => m.AboutPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
