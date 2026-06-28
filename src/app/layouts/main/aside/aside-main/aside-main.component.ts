
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  AfterViewInit,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuTree } from '../../../../core/models/menu.model';
import {
  DropdownMenuComponent,
  DropdownItem,
} from '../../../../shared/components/dropdown-menu/dropdown-menu.component';
import { MetronicInitService } from '../../../../core/services/metronic-init.service';
@Component({
  selector: 'app-aside-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aside-main.component.html',
  styleUrl: './aside-main.component.css',
})
export class AsideMainComponent implements OnChanges, AfterViewInit {
  @Input() modulos: MenuTree[] = [];
  @Input() loading = false;
  @Output() moduloSeleccionado = new EventEmitter<number>();
  @Output() avatarClicked = new EventEmitter<void>();
  dropdownVisible = false;
  moduloActivoId: number | null = null;
  private metronicInit = inject(MetronicInitService);

  userMenu: DropdownItem[] = [
    { label: 'Perfil', icon: 'fas fa-user', action: 'perfil' },
    { label: 'Permisos', icon: 'fas fa-lock', action: 'permisos' },
    { label: 'Configuraciones', icon: 'fas fa-cog', action: 'config' },
    { label: 'Cerrar sesión', icon: 'fas fa-sign-out-alt', action: 'logout' },
  ];

  ngAfterViewInit(): void {
    // setTimeout(() => this.metronicInit.initTooltips(), 0);
  }

  ngOnChanges(): void {
    // // Auto-selecciona el primer módulo al cargar
    // if (this.modulos.length > 0 && this.moduloActivoId === null) {
    //   this.moduloActivoId = this.modulos[0].modulo.id;
    // }
     // Re-inicializa cuando llegan los módulos desde la API
    // setTimeout(() => this.metronicInit.initTooltips(), 0);
  }

  seleccionar(id: number): void {
    this.moduloActivoId = id;
    this.moduloSeleccionado.emit(id);
  }

  toggleDropdown(): void {
    this.dropdownVisible = !this.dropdownVisible;
  }

  handleAction(action: string): void {
    console.log('Acción:', action);
    this.dropdownVisible = false;
  }

  onAvatarClick(): void {
    this.avatarClicked.emit();
  }
}
