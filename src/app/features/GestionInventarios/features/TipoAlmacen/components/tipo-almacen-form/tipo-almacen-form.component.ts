import { Component, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { TipoAlmacen } from '../../pages/tipo-almacen-page/tipo-almacen-page.component';
import { TipoAlmacenService } from '../../services/tipo-almacen.service';

@Component({
  selector: 'tipo-almacen-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tipo-almacen-form.component.html',
  styleUrl: './tipo-almacen-form.component.scss',
})
export class TipoAlmacenFormComponent implements OnInit {
  registro = input<TipoAlmacen | null>(null);
  onBack = output<void>();

  form!: FormGroup;
  isLoading = signal(false);

  constructor(
    private fb: FormBuilder,
    private service: TipoAlmacenService,
  ) {}

  ngOnInit(): void {
    const r = this.registro();
    this.form = this.fb.group({
      nombre:      [r?.nombre ?? '',      [Validators.required, Validators.maxLength(200)]],
      descripcion: [r?.descripcion ?? '', Validators.maxLength(200)],
      activo:      [r?.activo ?? true,    Validators.required],
    });
  }

  get esEdicion(): boolean { return this.registro() !== null; }
  get f() { return this.form.controls; }

  onGuardar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isLoading.set(true);

    const payload = {
      nombre:      this.form.value.nombre,
      descripcion: this.form.value.descripcion,
      activo:      this.form.value.activo,
    };

    const request$ = this.esEdicion
      ? this.service.actualizar(this.registro()!.id, payload)
      : this.service.crear(payload);

    request$.subscribe({
      next: () => {
        this.isLoading.set(false);
        Swal.fire({
          icon: 'success',
          title: this.esEdicion ? 'Registro actualizado' : 'Registro creado',
          text: `El tipo de almacén fue ${this.esEdicion ? 'actualizado' : 'creado'} correctamente.`,
          timer: 2000,
          showConfirmButton: false,
        }).then(() => this.onBack.emit());
      },
      error: (err) => {
        this.isLoading.set(false);
        Swal.fire({
          icon: 'error',
          title: 'Error al guardar',
          text: err?.error?.statusMessage || 'Ocurrió un error inesperado. Revisa la consola.',
        });
      },
    });
  }

  onCancelar(): void { this.onBack.emit(); }
}
