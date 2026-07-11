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
});
