import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FieldworkShell } from './fieldwork-shell';

describe('FieldworkShell', () => {
  let component: FieldworkShell;
  let fixture: ComponentFixture<FieldworkShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldworkShell],
    }).compileComponents();

    fixture = TestBed.createComponent(FieldworkShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
