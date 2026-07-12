import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MorrowFeatureHome } from './morrow-feature-home';

describe('MorrowFeatureHome', () => {
  let component: MorrowFeatureHome;
  let fixture: ComponentFixture<MorrowFeatureHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MorrowFeatureHome],
    }).compileComponents();

    fixture = TestBed.createComponent(MorrowFeatureHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
