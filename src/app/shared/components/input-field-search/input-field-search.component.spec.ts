import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputFieldSearchComponent } from './input-field-search.component';

describe('InputFieldSearchComponent', () => {
  let component: InputFieldSearchComponent;
  let fixture: ComponentFixture<InputFieldSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputFieldSearchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputFieldSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
