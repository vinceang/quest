import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';

type EvidenceMode = 'Movement' | 'Dwell' | 'Friction';
type Marker = {
  id: string;
  x: number;
  y: number;
  label: string;
  value: string;
  note: string;
};

@Component({
  selector: 'lib-fieldwork-visualization',
  imports: [],
  templateUrl: './fieldwork-visualization.html',
  styleUrl: './fieldwork-visualization.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldworkVisualization {
  protected readonly modes: readonly EvidenceMode[] = [
    'Movement',
    'Dwell',
    'Friction',
  ];
  protected readonly markers: readonly Marker[] = [
    {
      id: 'A',
      x: 18,
      y: 61,
      label: 'Entry threshold',
      value: '11.4 sec',
      note: 'Arrival slows where sightlines split.',
    },
    {
      id: 'B',
      x: 56,
      y: 31,
      label: 'Shared table',
      value: '+38%',
      note: 'Unplanned exchange peaks at the northeast edge.',
    },
    {
      id: 'C',
      x: 76,
      y: 72,
      label: 'Quiet room',
      value: '2.7×',
      note: 'Return visits rise when the door stays visible.',
    },
  ];
  protected readonly activeMode = signal<EvidenceMode>('Movement');
  protected readonly selectedId = signal('B');
  protected readonly selected = computed(
    () =>
      this.markers.find((marker) => marker.id === this.selectedId()) ??
      this.markers[0],
  );
  protected readonly lens = signal({ x: 66, y: 43 });

  protected setMode(mode: EvidenceMode): void {
    this.activeMode.set(mode);
  }

  protected selectMarker(id: string): void {
    this.selectedId.set(id);
  }

  protected trackPointer(event: PointerEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.lens.set({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  }
}
