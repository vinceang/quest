import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FieldworkFeatureHome } from './fieldwork-feature-home';

describe('FieldworkFeatureHome', () => {
  let component: FieldworkFeatureHome;
  let fixture: ComponentFixture<FieldworkFeatureHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldworkFeatureHome],
    }).compileComponents();

    fixture = TestBed.createComponent(FieldworkFeatureHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('presents the prototype thesis and interactive evidence field', () => {
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent?.replace(/\s/g, '')).toContain(
      'Buildingsleaveevidence.',
    );
    expect(root.querySelector('lib-fieldwork-visualization')).toBeTruthy();
    expect(root.querySelector('.prototype-note')?.textContent).toContain(
      'not the complete marketing site',
    );
  });
});
