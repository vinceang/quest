import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Portfolio Hub app', () => {
  it('renders an accessible shell with a skip link', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('a[href="#main"]')?.textContent,
    ).toContain('Skip');
    expect(
      fixture.nativeElement.querySelector('[data-brand="portfolio-hub"]'),
    ).toBeTruthy();
  });
});
