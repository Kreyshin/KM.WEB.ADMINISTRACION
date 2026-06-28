import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, tap, throwError } from 'rxjs';
import { LoginRq } from '../interfaces/loginRq';
import { LoginRs } from '../interfaces/loginRs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl: string = environment.apiUrl;
  private serviceUrl: string = `${this.apiUrl}/api/GestionSeguridad/Auth`;
  private user: LoginRs | null = null;

  constructor(private http: HttpClient) {}

  login(credentials: LoginRq): Observable<LoginRs> {
    return this.http
      .post<LoginRs>(`${this.serviceUrl}/token`, credentials)
      .pipe(
        tap((user) => (this.user = user)),
        tap((user) => {
          console.log('Login successful', user);
          localStorage.setItem('token', user.token.toString());
          localStorage.setItem('refresh-token', user.refreshToken.toString());
          localStorage.setItem('user', JSON.stringify(user.usuario));
        }),
        catchError((error) => {
          console.error('Login failed', error);
          return throwError(() => new Error('Login failed'));
        }),
      );
  }

  checkAuth(): boolean {
    if (!localStorage.getItem('token')) return false;
    const token = localStorage.getItem('token');
    return true;
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh-token');
    localStorage.removeItem('user');
  }
}
