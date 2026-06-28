import { Component, signal } from '@angular/core';
import { CategoriaListComponent } from '../../components/categoria-list/categoria-list.component';
import { CategoriaFormComponent } from '../../components/categoria-form/categoria-form.component';

export interface Categoria {
  id: number;
  uuid: string;
  nombre: string;
  descripcion: string;
  imagen?: string;
  estado: string;
  numProductos: number;
}

@Component({
  selector: 'app-categoria-page',
  standalone: true,
  imports: [CategoriaListComponent, CategoriaFormComponent],
  templateUrl: './categoria-page.component.html',
  styleUrl: './categoria-page.component.scss',
})
export class CategoriaPageComponent {
  vista = signal<'list' | 'form'>('list');
  categoriaSeleccionada = signal<Categoria | null>(null);

  irACrear(): void {
    this.categoriaSeleccionada.set(null);
    this.vista.set('form');
  }

  irAEditar(categoria: Categoria): void {
    this.categoriaSeleccionada.set(categoria);
    this.vista.set('form');
  }

  irALista(): void {
    this.categoriaSeleccionada.set(null);
    this.vista.set('list');
  }
}
