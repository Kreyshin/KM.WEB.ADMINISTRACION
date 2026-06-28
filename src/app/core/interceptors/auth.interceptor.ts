// core/interceptors/auth.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  // Si hay tokenEstatico en environment lo usa directamente (modo dev sin login)
  const rawToken = environment.tokenEstatico || localStorage.getItem('token');
  const token = rawToken
    ? rawToken.startsWith('Bearer ')
      ? rawToken
      : `Bearer ${rawToken}`
    : null;

  // Clona la request agregando el header Authorization
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: token } })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Token expirado o inválido → limpia y redirige al login
        localStorage.removeItem('token');
        router.navigate(['/login']);
      }
      return throwError(() => error);
    }),
  );
};
