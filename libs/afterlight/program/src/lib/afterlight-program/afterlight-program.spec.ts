import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfterlightProgram } from './afterlight-program';

describe('AfterlightProgram', () => {
  let component: AfterlightProgram;
  let fixture: ComponentFixture<AfterlightProgram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterlightProgram],
    }).compileComponents();

    fixture = TestBed.createComponent(AfterlightProgram);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
