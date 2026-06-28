import { Component, signal } from '@angular/core';
import { AlmacenListComponent } from '../../components/almacen-list/almacen-list.component';
import { AlmacenFormComponent } from '../../components/almacen-form/almacen-form.component';

export interface Almacen {
  id: number;
  uuid: string;
  codigo: string;
  nombre: string;
  direccion?: string;
  idTipoAlmacen?: number;
  tipoAlmacen?: string;
  idEstado: number;
  estado: string;
  ubigeo?: string;
  telefono?: string;
  latitud?: string;
  longitud?: string;
  idSucursal?: number;
  sucursal?: string;
}

@Component({
  selector: 'app-almacen-page',
  standalone: true,
  imports: [AlmacenListComponent, AlmacenFormComponent],
  templateUrl: './almacen-page.component.html',
  styleUrl: './almacen-page.component.scss',
})
export class AlmacenPageComponent {
  vista = signal<'list' | 'form'>('list');
  almacenSeleccionado = signal<Almacen | null>(null);

  irACrear(): void {
    this.almacenSeleccionado.set(null);
    this.vista.set('form');
  }

  irAEditar(almacen: Almacen): void {
    this.almacenSeleccionado.set(almacen);
    this.vista.set('form');
  }

  irALista(): void {
    this.almacenSeleccionado.set(null);
    this.vista.set('list');
  }
}
