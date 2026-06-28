import { Component, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Categoria } from '../../pages/categoria-page/categoria-page.component';

@Component({
  selector: 'categoria-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categoria-form.component.html',
  styleUrl: './categoria-form.component.scss',
})
export class CategoriaFormComponent implements OnInit {
  categoria = input<Categoria | null>(null);
  onBack = output<void>();

  form!: FormGroup;
  isLoading = signal(false);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    const cat = this.categoria();
    this.form = this.fb.group({
      nombre: [cat?.nombre ?? '', [Validators.required, Validators.maxLength(100)]],
      descripcion: [cat?.descripcion ?? '', Validators.maxLength(500)],
      estado: [cat?.estado ?? 'Activo', Validators.required],
    });
  }

  get esEdicion(): boolean {
    return this.categoria() !== null;
  }

  get f() {
    return this.form.controls;
  }

  onGuardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isLoading.set(true);
    // TODO: conectar con servicio
    setTimeout(() => {
      this.isLoading.set(false);
      this.onBack.emit();
    }, 800);
  }

  onCancelar(): void {
    this.onBack.emit();
  }
}
