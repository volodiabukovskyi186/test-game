import { ChangeDetectionStrategy, Component } from '@angular/core';

import { MiniGameComponent } from './features/mini-game/mini-game.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MiniGameComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {}
