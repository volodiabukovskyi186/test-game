import { Winner } from './game-status.model';

export interface GameResult {
  winner: Winner;
  playerScore: number;
  computerScore: number;
}
