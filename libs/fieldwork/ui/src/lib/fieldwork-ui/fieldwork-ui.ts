import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'lib-fieldwork-primitive',
  template: `<button type="button">{{ label() }}</button>`,
  styleUrl: './fieldwork-ui.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldworkUi {
  readonly label = input('Open annotation');
}
