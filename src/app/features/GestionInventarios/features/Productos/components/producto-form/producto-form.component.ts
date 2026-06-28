import { AfterViewInit, Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';

declare const KTImageInput: any;

@Component({
  selector: "producto-form",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./producto-form.component.html",
  styleUrl: "./producto-form.component.scss",
})
export class ProductoFormComponent implements AfterViewInit {
  onBack = output<void>();

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initImageInput();
    }, 0);
  }

  private initImageInput(): void {
    const element = document.querySelector('[data-kt-image-input="true"]');
    if (element && typeof KTImageInput !== "undefined") {
      new KTImageInput(element);
    }
  }

  onListado(): void {
    this.onBack.emit();
  }
}
