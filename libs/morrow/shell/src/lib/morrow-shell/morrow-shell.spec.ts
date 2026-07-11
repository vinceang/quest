import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MorrowShell } from './morrow-shell';

describe('MorrowShell', () => {
  let component: MorrowShell;
  let fixture: ComponentFixture<MorrowShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MorrowShell],
    }).compileComponents();

    fixture = TestBed.createComponent(MorrowShell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
