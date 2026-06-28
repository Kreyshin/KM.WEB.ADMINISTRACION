import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'shared-button-karma',
  imports: [CommonModule],
  templateUrl: './button-karma.component.html',
  styleUrl: './button-karma.component.css',
})
export class ButtonKarmaComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: 'primary' | 'secondary' | 'danger' = 'primary';
  @Input() disabled = false;
  @Input() loading = false;
  @Output() clicked = new EventEmitter<void>();

  get buttonClass(): string {
    // const base = 'text-white';

    const variants: Record<string, string> = {
      primary: 'button-primary-karma',
      secondary: 'bg-gray-600 hover:bg-gray-700',
      danger: 'bg-red-600 hover:bg-red-700',
    };

    return `${variants[this.variant]} ${
      this.disabled ? 'opacity-50 cursor-not-allowed' : ''
    }`;
  }
}
