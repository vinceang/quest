import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'lib-morrow-primitive',
  template: `<button type="button">{{ label() }}</button>`,
  styleUrl: './morrow-ui.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MorrowUi {
  readonly label = input('Discover Morrow');
}
