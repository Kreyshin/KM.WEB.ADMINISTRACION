import { Component, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';
import { InputFieldSearchComponent } from '../../../../../../shared/components/input-field-search/input-field-search.component';
import { UnidadMedida } from '../../pages/unidad-medida-page/unidad-medida-page.component';

@Component({
  selector: 'unidad-medida-list',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule, AgGridAngular, InputFieldSearchComponent],
  templateUrl: './unidad-medida-list.component.html',
})
export class UnidadMedidaListComponent {
  onCreate = output<void>();
  onEdit = output<UnidadMedida>();

  filtroTabla = signal('');
  selectedEstado = signal<boolean | null>(null);

  estados = [
    { value: true, label: 'Activo' },
    { value: false, label: 'Inactivo' },
  ];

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
      headerName: 'Unidad de Medida',
      flex: 2,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center gap-3 h-100">
          <div class="symbol symbol-40px">
            <div class="symbol-label bg-light-info">
              <i class="ki-duotone ki-abstract-14 fs-2 text-info">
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
      field: 'codigo',
      headerName: 'Código',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center h-100">
          <span class="badge badge-light fs-8 fw-bold">${p.value || '—'}</span>
        </div>
      `,
    },
    {
      field: 'activo',
      headerName: 'Estado',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => {
        const color = p.value ? 'success' : 'danger';
        const label = p.value ? 'Activo' : 'Inactivo';
        return `
          <div class="d-flex align-items-center h-100">
            <span class="badge badge-light-${color} fs-8 fw-semibold">${label}</span>
          </div>
        `;
      },
    },
    {
      field: 'acciones',
      headerName: '',
      width: 100,
      sortable: false,
      resizable: false,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center gap-2 h-100">
          <button class="btn btn-sm btn-icon btn-light btn-active-light-primary"
            data-action="editar" data-id="${p.data.uuid}" title="Editar">
            <i class="ki-duotone ki-pencil fs-5">
              <span class="path1"></span><span class="path2"></span>
            </i>
          </button>
          <button class="btn btn-sm btn-icon btn-light btn-active-light-danger"
            data-action="eliminar" data-id="${p.data.uuid}" title="Eliminar">
            <i class="ki-duotone ki-trash fs-5">
              <span class="path1"></span><span class="path2"></span>
              <span class="path3"></span><span class="path4"></span><span class="path5"></span>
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

  rowData: UnidadMedida[] = [
    { id: 1, uuid: 'um-0001', codigo: 'UND', nombre: 'Unidad', activo: true },
    { id: 2, uuid: 'um-0002', codigo: 'KG', nombre: 'Kilogramo', activo: true },
    { id: 3, uuid: 'um-0003', codigo: 'LT', nombre: 'Litro', activo: true },
    { id: 4, uuid: 'um-0004', codigo: 'MT', nombre: 'Metro', activo: true },
    { id: 5, uuid: 'um-0005', codigo: 'M2', nombre: 'Metro cuadrado', activo: true },
    { id: 6, uuid: 'um-0006', codigo: 'CAJ', nombre: 'Caja', activo: true },
    { id: 7, uuid: 'um-0007', codigo: 'DOC', nombre: 'Docena', activo: false },
    { id: 8, uuid: 'um-0008', codigo: 'PAR', nombre: 'Par', activo: true },
  ];
}
