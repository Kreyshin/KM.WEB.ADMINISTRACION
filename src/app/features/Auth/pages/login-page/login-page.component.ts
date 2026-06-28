import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormControl,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LogoKarmaComponent } from '../../../../shared/components/logo-karma/logo-karma.component';
import { InputFieldKarmaComponent } from '../../../../shared/components/input-field-karma/input-field-karma.component';
import { ButtonKarmaComponent } from '../../../../shared/components/button-karma/button-karma.component';
import { AuthService } from '../../services/auth.service';
import { take } from 'rxjs';
import { LoginRq } from '../../interfaces/loginRq';
import Swal from 'sweetalert2';
import { LoadingOverlayComponent } from '../../../../shared/components/loading-overlay/loading-overlay.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    LogoKarmaComponent,
    InputFieldKarmaComponent,
    ButtonKarmaComponent,
    LoadingOverlayComponent,
  ],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css',
})
export class LoginPageComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = signal(false);

  loginForm: FormGroup = this.fb.group({
    user: ['', Validators.required],
    password: ['', Validators.required],
  });

  get user(): FormControl {
    return this.loginForm.get('user') as FormControl;
  }

  get password(): FormControl {
    return this.loginForm.get('password') as FormControl;
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      const credentials: LoginRq = {
        usuario: this.loginForm.value.user,
        clave: this.loginForm.value.password,
        cod_sistema: 'KMWEB0000000001', // o el valor que corresponda
      };

      this.authService
        .login(credentials)
        .pipe(
          take(1), // solo se suscribe una vez y se completa
        )
        .subscribe({
          next: (response) => {
            console.log('Login exitoso', response);
            // redirige o guarda el token
            console.log('Formulario válido', this.loginForm.value);
            this.router.navigate(['/app/home']);
            this.isLoading.set(false);
          },
          error: (err) => {
            this.isLoading.set(false);
            console.error('Error al iniciar sesión', err);
            Swal.fire({
              icon: 'error',
              title: 'Credenciales incorrectas',
              text: 'El usuario o la contraseña no son válidos.',
              confirmButtonText: 'Intentar de nuevo',
              customClass: {
                confirmButton: 'button-primary-karma', // Usa estilos Metronic
              },
              buttonsStyling: false, // Permite que los estilos de Metronic se apliquen
            });
          },
        });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
