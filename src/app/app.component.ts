import { Component, inject, signal, Renderer2, DOCUMENT, AfterViewInit } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';

import { filter } from 'rxjs/operators';
import { MetronicInitService } from './core/services/metronic-init.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit {
  title = 'metronic-tailwind-angular';

  private metronicInitService = inject(MetronicInitService);
  private router = inject(Router);

  constructor() {
    // this.router.events
    //   .pipe(filter((e) => e instanceof NavigationEnd))
    //   .subscribe((e: NavigationEnd) => {
    //     if (!e.url.includes('/auth')) {
    //       this.metronicInitService.init();
    //     } else {
    //       console.log('→ ruta auth, limpiando clases'); // ← temporal
    //       document.documentElement.classList.remove('dark', 'h-full');
    //       document.documentElement.removeAttribute('data-kt-theme-mode');
    //       document.body.className = '';
    //     }
    //   });
    //  if (!this.router.url.includes('/auth')) {
    //    this.metronicInitService.init();
    //  }
  }
  ngAfterViewInit() {
    this.metronicInitService.setAppLayout();
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        setTimeout(() => {
          this.metronicInitService.init();
        }, 100);
      });
  }
}
