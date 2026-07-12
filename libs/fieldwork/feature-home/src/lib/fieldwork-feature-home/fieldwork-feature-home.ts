import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FieldworkVisualization } from '@quest/fieldwork-visualization';

@Component({
  selector: 'lib-fieldwork-feature-home',
  imports: [FieldworkVisualization],
  templateUrl: './fieldwork-feature-home.html',
  styleUrl: './fieldwork-feature-home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldworkFeatureHome {
  protected readonly loaded = signal(true);
}
