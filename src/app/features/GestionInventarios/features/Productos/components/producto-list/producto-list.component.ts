import { Component, output, signal } from "@angular/core";
import { InputFieldSearchComponent } from "../../../../../../shared/components/input-field-search/input-field-search.component";
import { NgSelectModule } from "@ng-select/ng-select";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'producto-list',
  imports: [
    InputFieldSearchComponent,
    NgSelectModule,
    CommonModule,
    FormsModule,
    AgGridAngular,
  ],
  standalone: true,
  templateUrl: './producto-list.component.html',
})
export class ProductoListComponent {
  onCreate = output<void>();

  filtroTabla = signal('');
  selectedStatus = signal<string | null>(null);

  statuses = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'scheduled', label: 'Scheduled' },
  ];

  onStatusChange(value: string | null): void {
    this.selectedStatus.set(value);
  }

  onNuevoUsuario(): void {
    this.onCreate.emit();
  }

  gridOptions: GridOptions = {
    rowHeight: 70,
    headerHeight: 40,
    suppressCellFocus: true,
    rowSelection: {
      mode: 'multiRow', // reemplaza "multiple"
      checkboxes: true, // reemplaza checkboxSelection en columna
      headerCheckbox: true, // reemplaza headerCheckboxSelection
      enableClickSelection: false, // reemplaza suppressRowClickSelection
    },
  };

  columnDefs: ColDef[] = [
    {
      field: 'nombre',
      headerName: 'Producto',
      flex: 2,
      cellRenderer: (p: ICellRendererParams) => `
      <div class="d-flex align-items-center gap-3 h-100">
        <div class="symbol symbol-40px">
          <img src="${p.data.imagenUrl || 'assets/media/productos/default.jpg'}"
               alt="${p.value}"
               class="rounded"
               onerror="this.src='assets/media/productos/default.jpg'"/>
        </div>
        <div class="d-flex flex-column justify-content-center">
          <span class="fw-semibold text-gray-800 lh-1">${p.value}</span>
          <span class="text-muted fs-8 mt-1">${p.data.codigo}</span>
        </div>
      </div>
    `,
    },
    {
      field: 'sku',
      headerName: 'SKU',
      flex: 1,
      cellClass: 'text-muted',
      cellRenderer: (p: ICellRendererParams) =>
        p.value
          ? `<span class="text-muted">${p.value}</span>`
          : `<span class="text-muted fst-italic">Sin SKU</span>`,
    },
    {
      field: 'categoria',
      headerName: 'Categoría',
      flex: 1,
      cellRenderer: (p: ICellRendererParams) => `
      <div class="d-flex align-items-center h-100">
        <span class="badge badge-light-info fs-8">${p.value || '—'}</span>
      </div>
    `,
    },
    {
      field: 'marca',
      headerName: 'Marca',
      flex: 1,
      cellClass: 'text-muted',
      cellRenderer: (p: ICellRendererParams) =>
        `<span class="text-muted">${p.value || '—'}</span>`,
    },
    {
      field: 'unidadMedida',
      headerName: 'U.M.',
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
        const map: Record<string, string> = {
          Activo: 'success',
          Inactivo: 'danger',
          Borrador: 'warning',
        };
        const color = map[p.value] || 'secondary';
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

  rowData = [
    {
      uuid: 'a1b2c3d4-0001',
      nombre: 'Polo Básico Cuello Redondo',
      codigo: 'PRD-001',
      sku: 'POLO-BLA-S',
      imagenUrl: 'assets/media/store/client/600x600/1.png',
      categoria: 'Polos',
      marca: 'Sin Marca',
      unidadMedida: 'UND',
      estado: 'Activo',
    },
    {
      uuid: 'a1b2c3d4-0002',
      nombre: 'Pantalón Drill Recto',
      codigo: 'PRD-002',
      sku: 'PANT-NEG-32',
      imagenUrl: 'assets/media/store/client/600x600/2.png',
      categoria: 'Pantalones',
      marca: 'Topitop',
      unidadMedida: 'UND',
      estado: 'Activo',
    },
    {
      uuid: 'a1b2c3d4-0003',
      nombre: 'Casaca Impermeable',
      codigo: 'PRD-003',
      sku: null,
      imagenUrl: 'assets/media/store/client/600x600/3.png',
      categoria: 'Casacas',
      marca: 'Hype',
      unidadMedida: 'UND',
      estado: 'Borrador',
    },
    {
      uuid: 'a1b2c3d4-0004',
      nombre: 'Camiseta Deportiva Dry Fit',
      codigo: 'PRD-004',
      sku: 'CAM-AZU-M',
      imagenUrl: 'assets/media/store/client/600x600/4.png',
      categoria: 'Camisetas',
      marca: 'Nike',
      unidadMedida: 'UND',
      estado: 'Activo',
    },
    {
      uuid: 'a1b2c3d4-0005',
      nombre: 'Short Deportivo',
      codigo: 'PRD-005',
      sku: 'SHO-GRI-L',
      imagenUrl: 'assets/media/store/client/600x600/5.png',
      categoria: 'Shorts',
      marca: 'Adidas',
      unidadMedida: 'UND',
      estado: 'Inactivo',
    },
    {
      uuid: 'a1b2c3d4-0006',
      nombre: 'Blusa Floral Manga Corta',
      codigo: 'PRD-006',
      sku: null,
      imagenUrl: 'assets/media/store/client/600x600/6.png',
      categoria: 'Blusas',
      marca: 'Sin Marca',
      unidadMedida: 'UND',
      estado: 'Activo',
    },
    {
      uuid: 'a1b2c3d4-0007',
      nombre: 'Chompa Lana Cuello Alto',
      codigo: 'PRD-007',
      sku: 'CHOM-ROJ-XL',
      imagenUrl: 'assets/media/store/client/600x600/7.png',
      categoria: 'Chompas',
      marca: 'Topy Top',
      unidadMedida: 'UND',
      estado: 'Activo',
    },
    {
      uuid: 'a1b2c3d4-0008',
      nombre: 'Falda Plisada Midi',
      codigo: 'PRD-008',
      sku: 'FAL-BEI-S',
      imagenUrl: 'assets/media/store/client/600x600/8.png',
      categoria: 'Faldas',
      marca: 'Sin Marca',
      unidadMedida: 'UND',
      estado: 'Borrador',
    },
  ];
}
