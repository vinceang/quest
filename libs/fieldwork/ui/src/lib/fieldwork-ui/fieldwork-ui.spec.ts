import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FieldworkUi } from './fieldwork-ui';

describe('FieldworkUi', () => {
  let component: FieldworkUi;
  let fixture: ComponentFixture<FieldworkUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldworkUi],
    }).compileComponents();

    fixture = TestBed.createComponent(FieldworkUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
