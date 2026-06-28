import {
  Component,
  EventEmitter,
  Input,
  Output,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DropdownItem {
  label: string;
  icon?: string;
  action?: string;
}

@Component({
  selector: 'app-dropdown-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown-menu.component.html',
  styleUrls: ['./dropdown-menu.component.css'],
})
export class DropdownMenuComponent {
  @Input() visible = false;
  @Input() userName = '';
  @Input() userEmail = '';
  @Input() userRole = '';
  @Input() avatarUrl = '/assets/media/avatars/kreyshin.png';
  @Input() items: DropdownItem[] = [];
  @Output() itemClick = new EventEmitter<string>();
  @Output() closed = new EventEmitter<void>();

  isDark = true; // ← estado del tema

  constructor() {
    const saved = localStorage.getItem('kt-theme-mode');
    this.isDark = saved ? saved === 'dark' : true; // default dark
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    const theme = this.isDark ? 'dark' : 'light';
    localStorage.setItem('kt-theme-mode', theme);

    const html = document.documentElement;
    html.classList.toggle('dark', this.isDark);
    html.classList.toggle('light', !this.isDark);
    html.setAttribute('data-theme', theme);
    html.setAttribute('data-kt-theme-mode', theme);
    html.setAttribute('data-bs-theme', theme); // <- añade si falta
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.km-dropdown-container')) {
      if (this.visible) this.closed.emit();
    }
  }

  onItemClick(action?: string) {
    if (action) this.itemClick.emit(action);
  }
}
