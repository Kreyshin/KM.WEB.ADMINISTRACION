import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class MetronicInitService {
  reset() {
    // HTML
    document.documentElement.className = '';
    document.documentElement.removeAttribute('data-kt-theme');
    document.documentElement.removeAttribute('data-kt-theme-mode');

    // BODY
    document.body.className = '';
  }

  setAppLayout() {
    if (!localStorage.getItem('kt-theme-mode')) {
      localStorage.setItem('kt-theme-mode', 'dark');
    }
    const savedTheme = localStorage.getItem('kt-theme-mode') || 'dark';
    document.documentElement.setAttribute('data-kt-theme', 'true');
    document.documentElement.setAttribute('data-kt-theme-mode', savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    document.documentElement.classList.toggle('light', savedTheme === 'light');

    document.body.classList.add(
      'antialiased',
      'flex',
      'h-full',
      'text-base',
      'text-foreground',
      '[--header-height:60px]',
      '[--sidebar-width:290px]',
      'bg-background',
    );
  }

  init() {
    // this.initTabs();
    // this.initSelect();
    // this.initDropdowns();
    // this.setAppLayout();
    // this.initTooltips();
  }
}
