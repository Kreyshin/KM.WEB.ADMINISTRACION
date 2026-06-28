import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aside-toggle',
  imports: [CommonModule],
  templateUrl: './aside-toggle.component.html',
  styleUrls: ['./aside-toggle.component.css'],
})
export class AsideToggleComponent {
  @Input() abierto = false;
  @Output() toggle = new EventEmitter<void>();
}
