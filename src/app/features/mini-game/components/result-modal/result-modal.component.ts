import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { GameResult } from '../../../../core/models/game-result.model';

@Component({
  selector: 'app-result-modal',
  standalone: true,
  templateUrl: './result-modal.component.html',
  styleUrl: './result-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResultModalComponent {
  readonly result = input.required<GameResult>();
  readonly restartClicked = output<void>();

  readonly winnerLabel = computed(() =>
    this.result().winner === 'player' ? 'Player wins' : 'Computer wins'
  );

  onRestartClick(): void {
    this.restartClicked.emit();
  }
}
