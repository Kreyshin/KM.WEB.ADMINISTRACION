import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  title = signal('Dashboard');
  module = signal('');
  section = signal('');

  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {

    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e: NavigationEnd) => {
        console.log(e.urlAfterRedirects);
        const data = this.getRouteData();
        this.title.set(data['title'] || 'Dashboard');
        this.module.set(data['module'] || '');
        this.section.set(data['section'] || '');
      });

    // Carga inicial
    const data = this.getRouteData();
    this.title.set(data['title'] || 'Dashboard');
    this.module.set(data['module'] || '');
    this.section.set(data['section'] || '');
  }

  private getRouteData(): any {
    let route = this.activatedRoute;
    while (route.firstChild) route = route.firstChild;
    return route.snapshot.data;
  }
}
