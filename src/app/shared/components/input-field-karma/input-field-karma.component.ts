import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'shared-input-field-karma',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input-field-karma.component.html',
  styleUrl: './input-field-karma.component.css',
})
export class InputFieldKarmaComponent {
  @Input() label!: string;
  @Input() id!: string;
  @Input() control!: FormControl;
  @Input() placeholder: string = '';
  @Input() type: string = 'text';
  @Input() autocomplete: string = 'off';
  @Input() errorMessage: string = 'Este campo es obligatorio';
}
