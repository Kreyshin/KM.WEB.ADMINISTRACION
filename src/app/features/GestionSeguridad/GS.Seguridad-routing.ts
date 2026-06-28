import { Routes } from '@angular/router';
import { MainLayoutComponent } from '../../layouts/main/main-layout.component';
import { AuthGuard } from '../Auth/guards/Auth.Guard';

export const GS_INVENTARIOS_ROUTES: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    // canActivate: [AuthGuard],
    // children: [{ path: '', component: MainPageComponent }],
  },

];
