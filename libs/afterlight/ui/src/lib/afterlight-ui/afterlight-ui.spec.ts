import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfterlightUi } from './afterlight-ui';

describe('AfterlightUi', () => {
  let component: AfterlightUi;
  let fixture: ComponentFixture<AfterlightUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterlightUi],
    }).compileComponents();

    fixture = TestBed.createComponent(AfterlightUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
