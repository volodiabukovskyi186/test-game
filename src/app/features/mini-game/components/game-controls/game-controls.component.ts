import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-game-controls',
  standalone: true,
  templateUrl: './game-controls.component.html',
  styleUrl: './game-controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameControlsComponent {
  readonly timeLimit = input.required<number>();
  readonly errorMessage = input<string | null>(null);
  readonly isPlaying = input(false);
  readonly canStart = input(true);

  readonly timeLimitChanged = output<string>();
  readonly startClicked = output<void>();
  readonly stopClicked = output<void>();

  onTimeLimitChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.timeLimitChanged.emit(target.value);
  }

  onStartClick(): void {
    this.startClicked.emit();
  }

  onStopClick(): void {
    this.stopClicked.emit();
  }
}
