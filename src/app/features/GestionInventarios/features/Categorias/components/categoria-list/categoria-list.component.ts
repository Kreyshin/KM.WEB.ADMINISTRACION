import { Component, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';
import { InputFieldSearchComponent } from '../../../../../../shared/components/input-field-search/input-field-search.component';
import { Categoria } from '../../pages/categoria-page/categoria-page.component';

@Component({
  selector: 'categoria-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgSelectModule,
    AgGridAngular,
    InputFieldSearchComponent,
  ],
  templateUrl: './categoria-list.component.html',
})
export class CategoriaListComponent {
  onCreate = output<void>();
  onEdit = output<Categoria>();

  filtroTabla = signal('');
  selectedStatus = signal<string | null>(null);

  statuses = [
    { value: 'Activo', label: 'Activo' },
    { value: 'Inactivo', label: 'Inactivo' },
  ];

  onStatusChange(value: string | null): void {
    this.selectedStatus.set(value);
  }

  onNuevaCategoria(): void {
    this.onCreate.emit();
  }

  gridOptions: GridOptions = {
    rowHeight: 64,
    headerHeight: 40,
    suppressCellFocus: true,
    rowSelection: {
      mode: 'multiRow',
      checkboxes: true,
      headerCheckbox: true,
      enableClickSelection: false,
    },
  };

  columnDefs: ColDef[] = [
    {
      field: 'nombre',
      headerName: 'Categoría',
      flex: 2,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center gap-3 h-100">
          <div class="symbol symbol-40px">
            <div class="symbol-label bg-light-primary">
              <i class="ki-duotone ki-category fs-2 text-primary">
                <span class="path1"></span>
                <span class="path2"></span>
              </i>
            </div>
          </div>
          <div class="d-flex flex-column justify-content-center">
            <span class="fw-semibold text-gray-800 lh-1">${p.value}</span>
            <span class="text-muted fs-8 mt-1">${p.data.uuid}</span>
          </div>
        </div>
      `,
    },
    {
      field: 'descripcion',
      headerName: 'Descripción',
      flex: 2,
      cellClass: 'text-muted',
      cellRenderer: (p: ICellRendererParams) =>
        p.value
          ? `<span class="text-muted">${p.value}</span>`
          : `<span class="text-muted fst-italic">Sin descripción</span>`,
    },
    {
      field: 'numProductos',
      headerName: 'Productos',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center h-100">
          <span class="badge badge-light-primary fs-8 fw-semibold">${p.value ?? 0} productos</span>
        </div>
      `,
    },
    {
      field: 'estado',
      headerName: 'Estado',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => {
        const color = p.value === 'Activo' ? 'success' : 'danger';
        return `
          <div class="d-flex align-items-center h-100">
            <span class="badge badge-light-${color} fs-8 fw-semibold">${p.value || '—'}</span>
          </div>
        `;
      },
    },
    {
      field: 'acciones',
      headerName: '',
      flex: 1,
      sortable: false,
      resizable: false,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center gap-2 h-100">
          <button
            class="btn btn-sm btn-icon btn-light btn-active-light-primary"
            data-action="editar"
            data-id="${p.data.uuid}"
            title="Editar">
            <i class="ki-duotone ki-pencil fs-5">
              <span class="path1"></span>
              <span class="path2"></span>
            </i>
          </button>
          <button
            class="btn btn-sm btn-icon btn-light btn-active-light-danger"
            data-action="eliminar"
            data-id="${p.data.uuid}"
            title="Eliminar">
            <i class="ki-duotone ki-trash fs-5">
              <span class="path1"></span>
              <span class="path2"></span>
              <span class="path3"></span>
              <span class="path4"></span>
              <span class="path5"></span>
            </i>
          </button>
        </div>
      `,
    },
  ];

  defaultColDef: ColDef = {
    flex: 1,
    resizable: true,
    sortable: true,
    headerClass: 'text-uppercase text-muted fs-7 fw-bold',
  };

  rowData: Categoria[] = [
    { id: 1, uuid: 'cat-0001', nombre: 'Polos', descripcion: 'Polos y camisetas básicas', estado: 'Activo', numProductos: 12 },
    { id: 2, uuid: 'cat-0002', nombre: 'Pantalones', descripcion: 'Pantalones de drill, jean y tela', estado: 'Activo', numProductos: 8 },
    { id: 3, uuid: 'cat-0003', nombre: 'Casacas', descripcion: 'Casacas impermeables y cortavientos', estado: 'Activo', numProductos: 5 },
    { id: 4, uuid: 'cat-0004', nombre: 'Camisetas', descripcion: 'Camisetas deportivas dry fit', estado: 'Activo', numProductos: 10 },
    { id: 5, uuid: 'cat-0005', nombre: 'Shorts', descripcion: 'Shorts deportivos y casuales', estado: 'Inactivo', numProductos: 3 },
    { id: 6, uuid: 'cat-0006', nombre: 'Blusas', descripcion: 'Blusas de temporada', estado: 'Activo', numProductos: 7 },
    { id: 7, uuid: 'cat-0007', nombre: 'Chompas', descripcion: 'Chompas y sweaters de lana', estado: 'Activo', numProductos: 4 },
    { id: 8, uuid: 'cat-0008', nombre: 'Faldas', descripcion: 'Faldas plisadas y midi', estado: 'Inactivo', numProductos: 2 },
  ];
}
