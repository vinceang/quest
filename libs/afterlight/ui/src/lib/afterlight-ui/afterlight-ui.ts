import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'lib-afterlight-primitive',
  template: `<button type="button">{{ label() }}</button>`,
  styleUrl: './afterlight-ui.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AfterlightUi {
  readonly label = input('Friday · 22:30');
}
