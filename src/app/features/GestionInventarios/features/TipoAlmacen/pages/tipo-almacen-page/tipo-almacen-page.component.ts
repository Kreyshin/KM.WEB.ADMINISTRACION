import { Component, signal } from '@angular/core';
import { TipoAlmacenListComponent } from '../../components/tipo-almacen-list/tipo-almacen-list.component';
import { TipoAlmacenFormComponent } from '../../components/tipo-almacen-form/tipo-almacen-form.component';

export interface TipoAlmacen {
  id: number;
  nombre: string;
  descripcion?: string;
  activo: boolean;
  estado?: string;
}

@Component({
  selector: 'app-tipo-almacen-page',
  standalone: true,
  imports: [TipoAlmacenListComponent, TipoAlmacenFormComponent],
  templateUrl: './tipo-almacen-page.component.html',
  styleUrl: './tipo-almacen-page.component.scss',
})
export class TipoAlmacenPageComponent {
  vista = signal<'list' | 'form'>('list');
  registroSeleccionado = signal<TipoAlmacen | null>(null);

  irACrear(): void {
    this.registroSeleccionado.set(null);
    this.vista.set('form');
  }

  irAEditar(registro: TipoAlmacen): void {
    this.registroSeleccionado.set(registro);
    this.vista.set('form');
  }

  irALista(): void {
    this.registroSeleccionado.set(null);
    this.vista.set('list');
  }
}
