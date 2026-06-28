import { AfterViewInit, Component, computed, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputFieldSearchComponent } from '../../../../../../shared/components/input-field-search/input-field-search.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { ProductoListComponent } from '../../components/producto-list/producto-list.component';
import { ProductoFormComponent } from '../../components/producto-form/producto-form.component';

interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  marca: string;
  precio: number;
  precioCosto: number;
  stock: number;
  stockMinimo: number;
  unidad: string;
  activo: boolean;
  imagen?: string;
  notas?: string;
}

declare var KTMenu: any;
declare var KTTabs: any;

@Component({
  selector: 'app-producto-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DecimalPipe,
    NgSelectModule,
    ProductoListComponent,
    ProductoFormComponent,
  ],
  templateUrl: './producto-page.component.html',
  styleUrl: './producto-page.component.scss',
})
export class ProductoPageComponent {
  vista = signal<'list' | 'form'>('list');
  productoSeleccionado = signal<Producto | null>(null);

  irACrear(): void {
    this.productoSeleccionado.set(null);
    this.vista.set('form');
  }

  irAEditar(producto: Producto): void {
    this.productoSeleccionado.set(producto);
    this.vista.set('form');
  }

  irALista(): void {
    this.productoSeleccionado.set(null);
    this.vista.set('list');
  }
}
