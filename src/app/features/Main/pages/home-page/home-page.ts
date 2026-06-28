import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CardKarmaComponent } from '../../../../shared/components/card-karma/card-karma.component';

@Component({
  selector: 'app-home-page',
  imports: [CardKarmaComponent],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
