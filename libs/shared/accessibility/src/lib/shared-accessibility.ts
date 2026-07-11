import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, InjectionToken, inject } from '@angular/core';

export const REDUCED_MOTION = new InjectionToken<boolean>('REDUCED_MOTION', {
  providedIn: 'root',
  factory: () =>
    typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches,
});

let uniqueId = 0;
export function createAccessibleId(prefix = 'a11y'): string {
  uniqueId += 1;
  return `${prefix}-${uniqueId}`;
}

export function restoreFocus(element: HTMLElement | null): void {
  if (element?.isConnected) element.focus();
}

export function focusSkipTarget(
  fragment: string,
  documentRef: Document,
): boolean {
  const target = documentRef.getElementById(fragment);
  if (!target) return false;
  target.focus();
  return documentRef.activeElement === target;
}

@Directive({
  selector: '[questVisuallyHidden]',
  host: { class: 'quest-visually-hidden' },
})
export class VisuallyHidden {
  private readonly element = inject(ElementRef<HTMLElement>);
  private readonly documentRef = inject(DOCUMENT);

  constructor() {
    const style = this.documentRef.createElement('style');
    style.textContent =
      '.quest-visually-hidden{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}';
    this.element.nativeElement.ownerDocument.head.append(style);
  }
}
