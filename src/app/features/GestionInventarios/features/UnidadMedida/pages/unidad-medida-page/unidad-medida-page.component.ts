import { Component, signal } from '@angular/core';
import { UnidadMedidaListComponent } from '../../components/unidad-medida-list/unidad-medida-list.component';
import { UnidadMedidaFormComponent } from '../../components/unidad-medida-form/unidad-medida-form.component';

export interface UnidadMedida {
  id: number;
  uuid: string;
  codigo: string;
  nombre: string;
  activo: boolean;
}

@Component({
  selector: 'app-unidad-medida-page',
  standalone: true,
  imports: [UnidadMedidaListComponent, UnidadMedidaFormComponent],
  templateUrl: './unidad-medida-page.component.html',
  styleUrl: './unidad-medida-page.component.scss',
})
export class UnidadMedidaPageComponent {
  vista = signal<'list' | 'form'>('list');
  registroSeleccionado = signal<UnidadMedida | null>(null);

  irACrear(): void {
    this.registroSeleccionado.set(null);
    this.vista.set('form');
  }

  irAEditar(registro: UnidadMedida): void {
    this.registroSeleccionado.set(registro);
    this.vista.set('form');
  }

  irALista(): void {
    this.registroSeleccionado.set(null);
    this.vista.set('list');
  }
}
