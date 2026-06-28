// layout/main-layout/aside/aside-secondary/aside-secondary.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeccionConOpciones } from '../../../../core/models/menu.model';

@Component({
  selector: 'app-aside-secondary',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './aside-secondary.component.html',
  styleUrl: './aside-secondary.component.css',
})
export class AsideSecondaryComponent {
  @Input() secciones: SeccionConOpciones[] = [];
  @Input() visible = false;
}

