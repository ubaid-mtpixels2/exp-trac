import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-shell').then((m) => m.MainShellComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'expenses',
        loadComponent: () => import('./features/expenses/expenses').then((m) => m.ExpensesComponent),
      },
      {
        path: 'insights',
        loadComponent: () => import('./features/insights/insights').then((m) => m.InsightsComponent),
      },
    ],
  },
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-shell').then((m) => m.AuthShellComponent),
    canActivate: [guestGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login').then((m) => m.LoginComponent),
      },
      {
        path: 'signup',
        loadComponent: () => import('./features/auth/signup').then((m) => m.SignupComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
