import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MorrowUi } from './morrow-ui';

describe('MorrowUi', () => {
  let component: MorrowUi;
  let fixture: ComponentFixture<MorrowUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MorrowUi],
    }).compileComponents();

    fixture = TestBed.createComponent(MorrowUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
