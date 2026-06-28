// layout/main-layout/aside/aside/aside.component.ts
import {
  Component,
  inject,
  OnInit,
  signal,
  Output,
  EventEmitter,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../../../core/services/menu.service';
import { MenuTree, SeccionConOpciones } from '../../../../core/models/menu.model';
import {
  DropdownMenuComponent,
  DropdownItem,
} from '../../../../shared/components/dropdown-menu/dropdown-menu.component';
import { AsideMainComponent } from '../aside-main/aside-main.component';
import { AsideSecondaryComponent } from '../aside-secondary/aside-secondary.component';
import { AsideToggleComponent } from '../aside-toggle/aside-toggle.component';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [
    CommonModule,
    AsideMainComponent,
    AsideSecondaryComponent,
    AsideToggleComponent,
    DropdownMenuComponent,
  ],
  templateUrl: './aside.component.html',
  styleUrl: './aside.component.css',
})
export class AsideComponent implements OnInit {
  private menuService = inject(MenuService);

  /** Notifica al layout padre cuando el aside se minimiza/expande */
  @Output() asideToggled = new EventEmitter<boolean>();

  /** Notifica al layout que el usuario clickeó su avatar → layout abre dropdown */
  @Output() toggleDropdown = new EventEmitter<void>();

  // ── Estado UI ──
  asideMinimizado = false;
  sidebarFlotanteVisible = false;
  dropdownVisible = false;

  // ── Menú ──
  menuTree = signal<MenuTree[]>([]);
  moduloActivo = signal<MenuTree | null>(null);
  loadingMenu = signal(true);
  errorMenu = signal(false);

  // ── Usuario (reemplazar con AuthService) ──
  usuario = {
    nombre: 'Kreyshin',
    email: 'kreyshin@gmail.com',
    rol: 'Administrador',
  };

  userMenu: DropdownItem[] = [
    { label: 'Perfil', icon: 'fas fa-user', action: 'perfil' },
    { label: 'Permisos', icon: 'fas fa-lock', action: 'permisos' },
    { label: 'Configuraciones', icon: 'fas fa-cog', action: 'config' },
    { label: 'Cerrar sesión', icon: 'fas fa-sign-out-alt', action: 'logout' },
  ];

  ngOnInit(): void {
    const usuarioId = localStorage.getItem('user')
      ? JSON.parse(localStorage.getItem('user')!).idUsuario
      : null;
    const sistemaId = 1;

    // this.menuService.getMenu(usuarioId, sistemaId).subscribe({
    //   next: (tree) => {
    //     this.menuTree.set(tree);
    //     // if (tree.length > 0) {
    //     //   this.moduloActivo.set(tree[0]);
    //     //   this.sidebarFlotanteVisible = true;
    //     // }
    //     this.loadingMenu.set(false);
    //   },
    //   error: (err) => {
    //     console.error('Error cargando menú:', err);
    //     this.errorMenu.set(true);
    //     this.loadingMenu.set(false);
    //   },
    // });
  }

  get seccionesActivas(): SeccionConOpciones[] {
    return this.moduloActivo()?.secciones ?? [];
  }

  onModuloSeleccionado(moduloId: number): void {
    const found = this.menuTree().find((m) => m.modulo.id === moduloId) ?? null;
    this.moduloActivo.set(found);
    this.sidebarFlotanteVisible = true;
    this.asideMinimizado = true;
    this.asideToggled.emit(true);
  }

  toggleSidebarFlotante(): void {
    this.sidebarFlotanteVisible = !this.sidebarFlotanteVisible;
    this.asideMinimizado = this.sidebarFlotanteVisible;
    this.asideToggled.emit(this.asideMinimizado);
  }

  onAvatarClick(): void {
    this.toggleDropdown.emit(); // ← el layout decide qué hacer
  }
}
