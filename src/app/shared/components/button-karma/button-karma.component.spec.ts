import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonKarmaComponent } from './button-karma.component';

describe('ButtonKarmaComponent', () => {
  let component: ButtonKarmaComponent;
  let fixture: ComponentFixture<ButtonKarmaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonKarmaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonKarmaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
