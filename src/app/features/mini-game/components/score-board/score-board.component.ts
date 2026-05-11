import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-score-board',
  standalone: true,
  templateUrl: './score-board.component.html',
  styleUrl: './score-board.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScoreBoardComponent {
  readonly playerScore = input.required<number>();
  readonly computerScore = input.required<number>();
}
