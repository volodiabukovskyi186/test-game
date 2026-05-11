import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { GameCell } from '../../../../core/models/game-cell.model';
import { GameCellComponent } from '../game-cell/game-cell.component';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [GameCellComponent],
  templateUrl: './game-board.component.html',
  styleUrl: './game-board.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameBoardComponent {
  readonly cells = input.required<GameCell[]>();
  readonly cellSelected = output<number>();

  onCellSelected(cellId: number): void {
    this.cellSelected.emit(cellId);
  }
}
