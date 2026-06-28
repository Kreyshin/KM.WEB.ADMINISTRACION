import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  styleUrl: './auth-layout.component.css',
  template: `
    <div class="auth-wrapper">
      <div class="background-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
      </div>
      <router-outlet></router-outlet>
    </div>
  `,
})
export class AuthLayoutComponent {



}
