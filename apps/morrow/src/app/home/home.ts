import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <section class="home" [class.is-ready]="ready()">
      <p>Independent website foundation</p>
      <h1>Morrow</h1>
      <p>Architectural home-fragrance objects.</p>
    </section>
  `,
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly ready = signal(true);
}
