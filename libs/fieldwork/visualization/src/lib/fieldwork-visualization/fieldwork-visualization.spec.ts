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
});
