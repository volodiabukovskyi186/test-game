import { computed, Injectable, signal } from '@angular/core';

import { GameCell } from '../../../core/models/game-cell.model';
import { GameResult } from '../../../core/models/game-result.model';
import { GameStatus, Winner } from '../../../core/models/game-status.model';

const GRID_SIZE = 100;
const WINNING_SCORE = 10;
const MIN_TIME_LIMIT_MS = 300;
const MAX_TIME_LIMIT_MS = 10000;
const DEFAULT_TIME_LIMIT_MS = 1000;

@Injectable({
  providedIn: 'root'
})
export class GameStateService {
  private readonly cells = signal<GameCell[]>(this.createInitialCells());
  private readonly playerScore = signal(0);
  private readonly computerScore = signal(0);
  private readonly activeCellId = signal<number | null>(null);
  private readonly gameStatus = signal<GameStatus>('idle');
  private readonly timeLimitMs = signal<number>(DEFAULT_TIME_LIMIT_MS);
  private readonly errorMessage = signal<string | null>(null);
  private readonly result = signal<GameResult | null>(null);

  readonly cellsReadonly = this.cells.asReadonly();
  readonly playerScoreReadonly = this.playerScore.asReadonly();
  readonly computerScoreReadonly = this.computerScore.asReadonly();
  readonly activeCellIdReadonly = this.activeCellId.asReadonly();
  readonly gameStatusReadonly = this.gameStatus.asReadonly();
  readonly timeLimitMsReadonly = this.timeLimitMs.asReadonly();
  readonly errorMessageReadonly = this.errorMessage.asReadonly();
  readonly resultReadonly = this.result.asReadonly();

  readonly isPlaying = computed(() => this.gameStatus() === 'playing');
  readonly isFinished = computed(() => this.gameStatus() === 'finished');
  readonly canStart = computed(() => !this.isPlaying() && this.errorMessage() === null);

  private roundTimerId: ReturnType<typeof setTimeout> | null = null;

  setTimeLimit(value: number | string): void {
    const normalizedValue = typeof value === 'number' ? value : Number(value);

    if (value === '' || value === null || value === undefined || Number.isNaN(normalizedValue)) {
      this.errorMessage.set('Enter a valid number between 300 and 10000 milliseconds.');
      return;
    }

    if (!Number.isFinite(normalizedValue) || normalizedValue <= 0) {
      this.errorMessage.set('Time limit must be a positive number.');
      return;
    }

    if (normalizedValue < MIN_TIME_LIMIT_MS) {
      this.errorMessage.set(`Time limit must be at least ${MIN_TIME_LIMIT_MS} ms.`);
      return;
    }

    if (normalizedValue > MAX_TIME_LIMIT_MS) {
      this.errorMessage.set(`Time limit must be no more than ${MAX_TIME_LIMIT_MS} ms.`);
      return;
    }

    this.timeLimitMs.set(Math.floor(normalizedValue));
    this.errorMessage.set(null);
  }

  startGame(): void {
    if (this.isPlaying()) {
      return;
    }

    this.setTimeLimit(this.timeLimitMs());

    if (this.errorMessage()) {
      return;
    }

    this.resetBoard();
    this.gameStatus.set('playing');
    this.startNextRound();
  }

  stopGame(): void {
    if (!this.isPlaying()) {
      return;
    }

    this.resetBoard();
    this.gameStatus.set('idle');
  }

  handleCellClick(cellId: number): void {
    if (!this.isPlaying() || this.activeCellId() !== cellId) {
      return;
    }

    const activeCell = this.cells().find((cell) => cell.id === cellId);
    if (!activeCell || activeCell.status !== 'yellow') {
      return;
    }

    this.clearRoundTimer();
    this.activeCellId.set(null);
    this.cells.update((cells) =>
      cells.map((cell) => (cell.id === cellId ? { ...cell, status: 'green' } : cell))
    );

    const nextPlayerScore = this.playerScore() + 1;
    this.playerScore.set(nextPlayerScore);

    if (nextPlayerScore >= WINNING_SCORE) {
      this.finishGame('player');
      return;
    }

    this.startNextRound();
  }

  restartGame(): void {
    this.resetGame();
    this.startGame();
  }

  resetGame(): void {
    this.resetBoard();
    this.gameStatus.set('idle');
  }

  private resetBoard(): void {
    this.clearRoundTimer();
    this.cells.set(this.createInitialCells());
    this.playerScore.set(0);
    this.computerScore.set(0);
    this.activeCellId.set(null);
    this.errorMessage.set(null);
    this.result.set(null);
  }

  private startNextRound(): void {
    if (!this.isPlaying()) {
      return;
    }

    this.clearRoundTimer();

    const nextCell = this.getRandomBlueCell();
    if (!nextCell) {
      const winner = this.playerScore() >= this.computerScore() ? 'player' : 'computer';
      this.finishGame(winner);
      return;
    }

    this.activeCellId.set(nextCell.id);
    this.cells.update((cells) =>
      cells.map((cell) => (cell.id === nextCell.id ? { ...cell, status: 'yellow' } : cell))
    );

    const currentActiveCellId = nextCell.id;
    this.roundTimerId = setTimeout(() => {
      if (!this.isPlaying() || this.activeCellId() !== currentActiveCellId) {
        return;
      }

      this.markActiveCellAsMissed();
    }, this.timeLimitMs());
  }

  private markActiveCellAsMissed(): void {
    const currentActiveCellId = this.activeCellId();
    if (currentActiveCellId === null || !this.isPlaying()) {
      return;
    }

    const activeCell = this.cells().find((cell) => cell.id === currentActiveCellId);
    if (!activeCell || activeCell.status !== 'yellow') {
      return;
    }

    this.clearRoundTimer();
    this.activeCellId.set(null);
    this.cells.update((cells) =>
      cells.map((cell) =>
        cell.id === currentActiveCellId ? { ...cell, status: 'red' } : cell
      )
    );

    const nextComputerScore = this.computerScore() + 1;
    this.computerScore.set(nextComputerScore);

    if (nextComputerScore >= WINNING_SCORE) {
      this.finishGame('computer');
      return;
    }

    this.startNextRound();
  }

  private finishGame(winner: Winner): void {
    this.clearRoundTimer();

    const currentActiveCellId = this.activeCellId();
    if (currentActiveCellId !== null) {
      this.cells.update((cells) =>
        cells.map((cell) =>
          cell.id === currentActiveCellId && cell.status === 'yellow'
            ? { ...cell, status: 'blue' }
            : cell
        )
      );
    }

    this.activeCellId.set(null);
    this.gameStatus.set('finished');
    this.result.set({
      winner,
      playerScore: this.playerScore(),
      computerScore: this.computerScore()
    });
  }

  private clearRoundTimer(): void {
    if (this.roundTimerId !== null) {
      clearTimeout(this.roundTimerId);
      this.roundTimerId = null;
    }
  }

  private createInitialCells(): GameCell[] {
    return Array.from({ length: GRID_SIZE }, (_, id) => ({ id, status: 'blue' }));
  }

  private getAvailableBlueCells(): GameCell[] {
    return this.cells().filter((cell) => cell.status === 'blue');
  }

  private getRandomBlueCell(): GameCell | null {
    const availableCells = this.getAvailableBlueCells();
    if (availableCells.length === 0) {
      return null;
    }

    const randomIndex = Math.floor(Math.random() * availableCells.length);
    return availableCells[randomIndex] ?? null;
  }
}
