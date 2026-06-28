import { Routes } from '@angular/router';
import { MainLayoutComponent } from '../../layouts/main/main-layout.component';
// import { CategoriaPageComponent } from './Categoria/pages/categoria-page.component';
import { AuthGuard } from '../Auth/guards/Auth.Guard';
import { HomeComponent } from './pages/home-page/home-page';

export const MAIN_ROUTES: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    // canActivate: [AuthGuard],
    children: [
      {
        path: 'home',
        component: HomeComponent,
        data: { title: 'Dashboard', module: 'Home', section: '' },
      },
      {
        path: 'gestion-inventarios',
        loadChildren: () =>
          import('../GestionInventarios/GS.Inventarios-routing').then(
            (m) => m.GS_INVENTARIOS_ROUTES,
          ),
      },
    ],
  },
];
