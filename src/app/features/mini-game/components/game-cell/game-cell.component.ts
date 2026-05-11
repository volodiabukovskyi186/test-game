import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { GameCell } from '../../../../core/models/game-cell.model';

@Component({
  selector: 'app-game-cell',
  standalone: true,
  templateUrl: './game-cell.component.html',
  styleUrl: './game-cell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameCellComponent {
  readonly cell = input.required<GameCell>();
  readonly cellPressed = output<number>();

  readonly isDisabled = computed(() => this.cell().status !== 'yellow');
  readonly ariaLabel = computed(() => {
    const status = this.cell().status;

    switch (status) {
      case 'yellow':
        return `Active cell ${this.cell().id + 1}`;
      case 'green':
        return `Player claimed cell ${this.cell().id + 1}`;
      case 'red':
        return `Computer claimed cell ${this.cell().id + 1}`;
      default:
        return `Available blue cell ${this.cell().id + 1}`;
    }
  });

  onClick(): void {
    this.cellPressed.emit(this.cell().id);
  }
}
