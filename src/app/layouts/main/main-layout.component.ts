import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {
  DropdownMenuComponent,
  DropdownItem,
} from '../../shared/components/dropdown-menu/dropdown-menu.component';
import { AsideComponent } from './aside/aside/aside.component';
import { HeaderComponent } from './header/header.component';
import { AuthService } from '../../features/Auth/services/auth.service';

@Component({
  imports: [
    DropdownMenuComponent,
    HeaderComponent,
    AsideComponent,
    RouterOutlet,
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css'],
})
export class MainLayoutComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  asideMinimizado = false;
  dropdownVisible = false;

  usuario = {
    nombre: 'Kreyshin',
    email: 'kreyshin@gmail.com',
    rol: 'Administrador',
  };

  userMenu: DropdownItem[] = [
    { label: 'Perfil', icon: 'ki-filled ki-user', action: 'perfil' },
    { label: 'Permisos', icon: 'ki-filled ki-lock', action: 'permisos' },
    {
      label: 'Configuraciones',
      icon: 'ki-filled ki-setting-2',
      action: 'config',
    },
    {
      label: 'Cerrar sesión',
      icon: 'ki-filled ki-exit-right',
      action: 'logout',
    },
  ];

  onAsideToggled(minimizado: boolean): void {
    this.asideMinimizado = minimizado;
  }

  handleAction(action: string): void {
    console.log('Acción seleccionada:', action);
    this.dropdownVisible = false;

    if (action === 'logout') {
      this.authService.logout();
      this.router.navigate(['/auth']);
    }
  }
}
