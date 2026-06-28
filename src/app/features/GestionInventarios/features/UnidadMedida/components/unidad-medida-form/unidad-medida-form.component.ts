import { Component, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UnidadMedida } from '../../pages/unidad-medida-page/unidad-medida-page.component';

@Component({
  selector: 'unidad-medida-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './unidad-medida-form.component.html',
  styleUrl: './unidad-medida-form.component.scss',
})
export class UnidadMedidaFormComponent implements OnInit {
  registro = input<UnidadMedida | null>(null);
  onBack = output<void>();

  form!: FormGroup;
  isLoading = signal(false);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    const r = this.registro();
    this.form = this.fb.group({
      codigo: [r?.codigo ?? '', [Validators.required, Validators.maxLength(10)]],
      nombre: [r?.nombre ?? '', [Validators.required, Validators.maxLength(300)]],
      activo: [r?.activo ?? true, Validators.required],
    });
  }

  get esEdicion(): boolean { return this.registro() !== null; }
  get f() { return this.form.controls; }

  onGuardar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading.set(true);
    // TODO: conectar con servicio
    setTimeout(() => { this.isLoading.set(false); this.onBack.emit(); }, 800);
  }

  onCancelar(): void { this.onBack.emit(); }
}
