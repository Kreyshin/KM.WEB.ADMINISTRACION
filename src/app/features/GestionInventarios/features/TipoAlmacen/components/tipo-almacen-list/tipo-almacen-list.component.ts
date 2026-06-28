import { Component, OnInit, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { AgGridAngular } from 'ag-grid-angular';
import { CellClickedEvent, ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';
import Swal from 'sweetalert2';
import { InputFieldSearchComponent } from '../../../../../../shared/components/input-field-search/input-field-search.component';
import { TipoAlmacen } from '../../pages/tipo-almacen-page/tipo-almacen-page.component';
import { TipoAlmacenService } from '../../services/tipo-almacen.service';

@Component({
  selector: 'tipo-almacen-list',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule, AgGridAngular, InputFieldSearchComponent],
  templateUrl: './tipo-almacen-list.component.html',
  styleUrl: './tipo-almacen-list.component.scss',
})
export class TipoAlmacenListComponent implements OnInit {
  onCreate = output<void>();
  onEdit = output<TipoAlmacen>();

  filtroTabla = signal('');
  selectedEstado = signal<boolean | null>(null);
  isLoading = signal(false);
  rowData = signal<TipoAlmacen[]>([]);

  estados = [
    { value: true, label: 'Activo' },
    { value: false, label: 'Inactivo' },
  ];

  constructor(private service: TipoAlmacenService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.isLoading.set(true);
    this.service.consultar({ activo: this.selectedEstado() ?? undefined }).subscribe({
      next: (data) => {
        this.rowData.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo cargar la lista de tipos de almacén.' });
      },
    });
  }

  onFiltroEstadoChange(value: boolean | null): void {
    this.selectedEstado.set(value);
    this.cargarDatos();
  }

  onCellClicked(event: CellClickedEvent): void {
    if (event.colDef?.field !== 'acciones') return;
    const target = (event.event?.target as HTMLElement)?.closest('[data-action]') as HTMLElement;
    if (!target) return;
    const action = target.getAttribute('data-action');
    const row = event.data as TipoAlmacen;
    if (action === 'editar') {
      this.onEdit.emit(row);
    } else if (action === 'eliminar') {
      this.confirmarEliminar(row);
    }
  }

  private confirmarEliminar(row: TipoAlmacen): void {
    Swal.fire({
      title: '¿Eliminar tipo de almacén?',
      text: `Se eliminará "${row.nombre}". Esta acción no se puede deshacer.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#d33',
    }).then((result) => {
      if (!result.isConfirmed) return;
      this.service.eliminar(row.id).subscribe({
        next: () => {
          Swal.fire({ icon: 'success', title: 'Eliminado', text: `"${row.nombre}" fue eliminado correctamente.`, timer: 2000, showConfirmButton: false });
          this.cargarDatos();
        },
        error: (err) => {
          Swal.fire({ icon: 'error', title: 'Error al eliminar', text: err?.error?.statusMessage || 'Ocurrió un error inesperado.' });
        },
      });
    });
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
      headerName: 'Tipo de Almacén',
      flex: 2,
      cellRenderer: (p: ICellRendererParams) => `
        <div class="d-flex align-items-center gap-3 h-100">
          <div class="symbol symbol-40px">
            <div class="symbol-label bg-light-warning">
              <i class="ki-duotone ki-abstract-26 fs-2 text-warning">
                <span class="path1"></span>
                <span class="path2"></span>
              </i>
            </div>
          </div>
          <div class="d-flex flex-column justify-content-center">
            <span class="fw-semibold text-gray-800 lh-1">${p.value}</span>
            <span class="text-muted fs-8 mt-1">#${p.data.id}</span>
          </div>
        </div>
      `,
    },
    {
      field: 'descripcion',
      headerName: 'Descripción',
      flex: 3,
      cellRenderer: (p: ICellRendererParams) =>
        p.value
          ? `<span class="text-muted">${p.value}</span>`
          : `<span class="text-muted fst-italic">Sin descripción</span>`,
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
            data-action="editar" data-id="${p.data.id}" title="Editar">
            <i class="ki-duotone ki-pencil fs-5">
              <span class="path1"></span><span class="path2"></span>
            </i>
          </button>
          <button class="btn btn-sm btn-icon btn-light btn-active-light-danger"
            data-action="eliminar" data-id="${p.data.id}" title="Eliminar">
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
}
