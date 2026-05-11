import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { GameBoardComponent } from './components/game-board/game-board.component';
import { GameControlsComponent } from './components/game-controls/game-controls.component';
import { ResultModalComponent } from './components/result-modal/result-modal.component';
import { ScoreBoardComponent } from './components/score-board/score-board.component';
import { GameStateService } from './services/game-state.service';

@Component({
  selector: 'app-mini-game',
  standalone: true,
  imports: [GameControlsComponent, ScoreBoardComponent, GameBoardComponent, ResultModalComponent],
  providers: [GameStateService],
  templateUrl: './mini-game.component.html',
  styleUrl: './mini-game.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MiniGameComponent {
  readonly gameState = inject(GameStateService);

  readonly cells = this.gameState.cellsReadonly;
  readonly playerScore = this.gameState.playerScoreReadonly;
  readonly computerScore = this.gameState.computerScoreReadonly;
  readonly timeLimitMs = this.gameState.timeLimitMsReadonly;
  readonly errorMessage = this.gameState.errorMessageReadonly;
  readonly result = this.gameState.resultReadonly;
  readonly isPlaying = this.gameState.isPlaying;
  readonly gameStatus = this.gameState.gameStatusReadonly;
  readonly canStart = this.gameState.canStart;

  onTimeLimitChange(value: string): void {
    this.gameState.setTimeLimit(value);
  }

  onStart(): void {
    this.gameState.startGame();
  }

  onStop(): void {
    this.gameState.stopGame();
  }

  onCellSelected(cellId: number): void {
    this.gameState.handleCellClick(cellId);
  }

  onRestart(): void {
    this.gameState.restartGame();
  }
}
