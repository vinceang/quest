import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfterlightShell } from './afterlight-shell';

describe('AfterlightShell', () => {
  let component: AfterlightShell;
  let fixture: ComponentFixture<AfterlightShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterlightShell],
    }).compileComponents();

    fixture = TestBed.createComponent(AfterlightShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
