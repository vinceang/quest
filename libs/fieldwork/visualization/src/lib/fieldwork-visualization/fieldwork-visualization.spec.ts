import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FieldworkVisualization } from './fieldwork-visualization';

describe('FieldworkVisualization', () => {
  let component: FieldworkVisualization;
  let fixture: ComponentFixture<FieldworkVisualization>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldworkVisualization],
    }).compileComponents();

    fixture = TestBed.createComponent(FieldworkVisualization);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('switches evidence layers and exposes the selected annotation', () => {
    const root = fixture.nativeElement as HTMLElement;
    const dwell = Array.from(root.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Dwell',
    );
    const entry = root.querySelector<HTMLButtonElement>(
      'button[aria-label="Entry threshold: 11.4 sec"]',
    );

    dwell?.click();
    entry?.click();
    fixture.detectChanges();

    expect(dwell?.getAttribute('aria-pressed')).toBe('true');
    expect(root.querySelector('.reading')?.textContent).toContain('11.4 sec');
    expect(root.querySelector('.reading')?.textContent).toContain(
      'Arrival slows where sightlines split.',
    );
  });
});
