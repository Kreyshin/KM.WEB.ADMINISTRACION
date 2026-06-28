import { Routes} from "@angular/router";
import { LoginPageComponent } from "./pages/login-page/login-page.component";
import { AuthLayoutComponent } from "../../layouts/auth/auth-layout.component";
import { ResetPasswordPageComponent } from "./pages/reset-password-page/reset-password-page.component";
import { publicGuard } from "./guards/Auth.Guard";



export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        canActivate: [publicGuard],
        loadComponent: () =>
          import('./pages/login-page/login-page.component').then(
            (m) => m.LoginPageComponent,
          ),
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('./pages/reset-password-page/reset-password-page.component').then(
            (m) => m.ResetPasswordPageComponent,
          ),
      },
    ],
  },
];
