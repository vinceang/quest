import '@angular/compiler';

import {
  createAccessibleId,
  focusSkipTarget,
  restoreFocus,
} from './shared-accessibility';

describe('accessibility utilities', () => {
  it('creates stable, collision-safe IDs', () => {
    expect(createAccessibleId('field')).not.toBe(createAccessibleId('field'));
  });

  it('restores focus to a connected element', () => {
    const button = document.createElement('button');
    document.body.append(button);
    restoreFocus(button);
    expect(document.activeElement).toBe(button);
    button.remove();
  });

  it('focuses a skip-link target', () => {
    const main = document.createElement('main');
    main.id = 'content';
    main.tabIndex = -1;
    document.body.append(main);
    expect(focusSkipTarget('content', document)).toBe(true);
    main.remove();
  });
});
