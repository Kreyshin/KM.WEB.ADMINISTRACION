import { Component, input, Input, model } from '@angular/core';

@Component({
  selector: 'shared-input-field-search',
  imports: [],
  templateUrl: './input-field-search.component.html',
  styleUrl: './input-field-search.component.scss',
})
export class InputFieldSearchComponent {

  placeHolder = input<string>();
  value = model<string>('');
}
