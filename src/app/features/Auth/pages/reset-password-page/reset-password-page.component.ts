import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormControl,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LogoKarmaComponent } from '../../../../shared/components/logo-karma/logo-karma.component';
import { InputFieldKarmaComponent } from '../../../../shared/components/input-field-karma/input-field-karma.component';

@Component({
  selector: 'app-reset-password-page',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    LogoKarmaComponent,
    InputFieldKarmaComponent],
  templateUrl: './reset-password-page.component.html',
  styleUrl: './reset-password-page.component.css',
})
export class ResetPasswordPageComponent {
  resetPasswordForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.resetPasswordForm = this.fb.group(
      {
        user: ['', [Validators.required]]
      }
    );
  }

  get user(): FormControl {
    return this.resetPasswordForm.get('user') as FormControl;
  }



  onSubmit() {
    if (this.resetPasswordForm.valid) {
      console.log('Formulario válido', this.resetPasswordForm.value);
    } else {
      this.resetPasswordForm.markAllAsTouched();
    }
  }
}
