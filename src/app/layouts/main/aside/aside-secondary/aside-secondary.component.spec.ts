import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsideSecondaryComponent } from './aside-secondary.component';

describe('AsideSecondaryComponent', () => {
  let component: AsideSecondaryComponent;
  let fixture: ComponentFixture<AsideSecondaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsideSecondaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsideSecondaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
