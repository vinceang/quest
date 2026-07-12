import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfterlightFeatureHome } from './afterlight-feature-home';

describe('AfterlightFeatureHome', () => {
  let component: AfterlightFeatureHome;
  let fixture: ComponentFixture<AfterlightFeatureHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterlightFeatureHome],
    }).compileComponents();

    fixture = TestBed.createComponent(AfterlightFeatureHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
