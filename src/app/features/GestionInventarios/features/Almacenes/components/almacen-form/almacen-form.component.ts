import { Component, input, output, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Almacen } from '../../pages/almacen-page/almacen-page.component';

@Component({
  selector: 'almacen-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './almacen-form.component.html',
  styleUrl: './almacen-form.component.scss',
})
export class AlmacenFormComponent implements OnInit {
  almacen = input<Almacen | null>(null);
  onBack = output<void>();

  form!: FormGroup;
  isLoading = signal(false);

  tiposAlmacen = [
    { id: 1, nombre: 'Principal' },
    { id: 2, nombre: 'Secundario' },
    { id: 3, nombre: 'Tránsito' },
    { id: 4, nombre: 'Externo' },
  ];

  sucursales = [
    { id: 1, nombre: 'Lima Centro' },
    { id: 2, nombre: 'Lima Norte' },
    { id: 3, nombre: 'Lima Sur' },
    { id: 4, nombre: 'Lima Este' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    const a = this.almacen();
    this.form = this.fb.group({
      codigo:        [a?.codigo ?? '',      [Validators.required, Validators.maxLength(20)]],
      nombre:        [a?.nombre ?? '',      [Validators.required, Validators.maxLength(200)]],
      direccion:     [a?.direccion ?? '',   Validators.maxLength(200)],
      telefono:      [a?.telefono ?? '',    Validators.maxLength(20)],
      ubigeo:        [a?.ubigeo ?? '',      Validators.maxLength(50)],
      idTipoAlmacen: [a?.idTipoAlmacen ?? null],
      idSucursal:    [a?.idSucursal ?? null],
      idEstado:      [a?.idEstado ?? 1,     Validators.required],
      latitud:       [a?.latitud ?? '',     Validators.maxLength(200)],
      longitud:      [a?.longitud ?? '',    Validators.maxLength(100)],
    });
  }

  get esEdicion(): boolean {
    return this.almacen() !== null;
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
