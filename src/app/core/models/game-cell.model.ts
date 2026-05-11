export type CellStatus = 'blue' | 'yellow' | 'green' | 'red';

export interface GameCell {
  id: number;
  status: CellStatus;
}
