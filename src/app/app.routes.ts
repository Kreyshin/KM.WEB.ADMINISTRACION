import { Routes } from '@angular/router';
import { AuthGuard, publicGuard } from './features/Auth/guards/Auth.Guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'auth' },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/Auth/auth-routing').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'app',
    // canActivate: [AuthGuard],
    loadChildren: () =>
      import('./features/Main/main-routing').then((m) => m.MAIN_ROUTES),
  },
  { path: '**', redirectTo: 'auth' }
];
