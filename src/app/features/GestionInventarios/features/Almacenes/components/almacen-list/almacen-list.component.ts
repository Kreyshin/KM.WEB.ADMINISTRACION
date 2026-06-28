import { Component, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';
import { InputFieldSearchComponent } from '../../../../../../shared/components/input-field-search/input-field-search.component';
import { Almacen } from '../../pages/almacen-page/almacen-page.component';

@Component({
  selector: 'almacen-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NgSelectModule,
    AgGridAngular,
    InputFieldSearchComponent,
  ],
  templateUrl: './almacen-list.component.html',
})
export class AlmacenListComponent {
  onCreate = output<void>();
  onEdit = output<Almacen>();

  filtroTabla = signal('');
  selectedEstado = signal<string | null>(null);
  selectedTipo = signal<string | null>(null);

  estados = [
    { value: 'Activo', label: 'Activo' },
    { value: 'Inactivo', label: 'Inactivo' },
  ];

  tipos = [
    { value: 'Principal', label: 'Principal' },
    { value: 'Secundario', label: 'Secundario' },
    { value: 'Tránsito', label: 'Tránsito' },
    { value: 'Externo', label: 'Externo' },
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
      headerName: 'Almacén',
      flex: 2,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center gap-3 h-100">
          <div class="symbol symbol-40px">
            <div class="symbol-label bg-light-warning">
              <i class="ki-duotone ki-home-2 fs-2 text-warning">
                <span class="path1"></span>
                <span class="path2"></span>
              </i>
            </div>
          </div>
          <div class="d-flex flex-column justify-content-center">
            <span class="fw-semibold text-gray-800 lh-1">${p.value}</span>
            <span class="text-muted fs-8 mt-1">${p.data.codigo}</span>
          </div>
        </div>
      `,
    },
    {
      field: 'direccion',
      headerName: 'Dirección',
      flex: 2,
      cellRenderer: (p: ICellRendererParams) =>
        p.value
          ? `<span class="text-muted">${p.value}</span>`
          : `<span class="text-muted fst-italic">Sin dirección</span>`,
    },
    {
      field: 'tipoAlmacen',
      headerName: 'Tipo',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center h-100">
          <span class="badge badge-light-warning fs-8 fw-semibold">${p.value || '—'}</span>
        </div>
      `,
    },
    {
      field: 'telefono',
      headerName: 'Teléfono',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) =>
        p.value
          ? `<span class="text-muted">${p.value}</span>`
          : `<span class="text-muted fst-italic">—</span>`,
    },
    {
      field: 'sucursal',
      headerName: 'Sucursal',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center h-100">
          <span class="badge badge-light fs-8">${p.value || '—'}</span>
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
      width: 100,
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

  rowData: Almacen[] = [
    { id: 1, uuid: 'alm-0001', codigo: 'ALM-001', nombre: 'Almacén Central Lima', direccion: 'Av. Industrial 1250, Ate', idTipoAlmacen: 1, tipoAlmacen: 'Principal', idEstado: 1, estado: 'Activo', telefono: '01-234-5678', ubigeo: '150101', latitud: '-12.0464', longitud: '-77.0428', idSucursal: 1, sucursal: 'Lima Centro' },
    { id: 2, uuid: 'alm-0002', codigo: 'ALM-002', nombre: 'Almacén Norte', direccion: 'Av. Los Olivos 450, Los Olivos', idTipoAlmacen: 2, tipoAlmacen: 'Secundario', idEstado: 1, estado: 'Activo', telefono: '01-567-8901', ubigeo: '150132', latitud: '-11.9929', longitud: '-77.0624', idSucursal: 2, sucursal: 'Lima Norte' },
    { id: 3, uuid: 'alm-0003', codigo: 'ALM-003', nombre: 'Almacén Sur Chorrillos', direccion: 'Jr. Los Pinos 890, Chorrillos', idTipoAlmacen: 2, tipoAlmacen: 'Secundario', idEstado: 1, estado: 'Activo', telefono: '01-345-6789', ubigeo: '150109', latitud: '-12.1628', longitud: '-77.0201', idSucursal: 3, sucursal: 'Lima Sur' },
    { id: 4, uuid: 'alm-0004', codigo: 'ALM-004', nombre: 'Depósito Tránsito Puerto', direccion: 'Av. Argentina 2500, Callao', idTipoAlmacen: 3, tipoAlmacen: 'Tránsito', idEstado: 1, estado: 'Activo', telefono: '01-456-7890', ubigeo: '070101', latitud: '-12.0547', longitud: '-77.1186', idSucursal: 1, sucursal: 'Lima Centro' },
    { id: 5, uuid: 'alm-0005', codigo: 'ALM-005', nombre: 'Almacén Externo Proveedor A', direccion: 'Calle Las Flores 120, Villa El Salvador', idTipoAlmacen: 4, tipoAlmacen: 'Externo', idEstado: 2, estado: 'Inactivo', ubigeo: '150142', idSucursal: 3, sucursal: 'Lima Sur' },
    { id: 6, uuid: 'alm-0006', codigo: 'ALM-006', nombre: 'Almacén Este San Juan', direccion: 'Av. Los Héroes 560, San Juan de Lurigancho', idTipoAlmacen: 2, tipoAlmacen: 'Secundario', idEstado: 1, estado: 'Activo', telefono: '01-678-9012', ubigeo: '150122', latitud: '-12.0021', longitud: '-77.0011', idSucursal: 4, sucursal: 'Lima Este' },
  ];
}
