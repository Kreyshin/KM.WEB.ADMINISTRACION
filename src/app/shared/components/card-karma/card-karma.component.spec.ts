import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardKarmaComponent } from './card-karma.component';

describe('CardKarmaComponent', () => {
  let component: CardKarmaComponent;
  let fixture: ComponentFixture<CardKarmaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardKarmaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardKarmaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
