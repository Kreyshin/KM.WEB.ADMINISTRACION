import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoKarmaComponent } from './logo-karma.component';

describe('LogoKarmaComponent', () => {
  let component: LogoKarmaComponent;
  let fixture: ComponentFixture<LogoKarmaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogoKarmaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogoKarmaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
