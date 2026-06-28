import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputFieldKarmaComponent } from './input-field-karma.component';

describe('InputFieldKarmaComponent', () => {
  let component: InputFieldKarmaComponent;
  let fixture: ComponentFixture<InputFieldKarmaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputFieldKarmaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputFieldKarmaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
