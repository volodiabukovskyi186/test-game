# Angular 20 Interactive Mini-Game

A production-style Angular 20 mini-game built with standalone components and Signals. The player races the computer on a 10x10 grid by clicking the active yellow cell before the round timer expires.

## Features

- 10x10 responsive game board with locked blue, yellow, green, and red cell states
- Signal-driven `GameStateService` as the single source of truth for game logic and UI state
- Start flow with inline validation for reaction time input
- Score tracking for player and computer with first-to-10 win logic
- Custom accessible result modal with restart action
- Standalone Angular 20 components using `@for`, `@if`, `computed()`, `input()`, and `output()`
- Responsive polished UI with keyboard-accessible controls and visible focus states

## Tech Stack

- Angular 20
- TypeScript
- Angular Signals
- Standalone components
- SCSS / CSS3
- HTML5

## Run Locally

```bash
npm install
npm start
```

Alternative Angular CLI command:

```bash
ng serve
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

## Deploy

### Vercel

1. Import the repository into Vercel.
2. Framework preset: `Angular`.
3. Build command: `npm run build`.
4. Output directory: `dist/test-task-game/browser`.

### Netlify

1. Connect the repository in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist/test-task-game/browser`.
4. If needed, add a redirect rule for SPA routing, though this app currently uses a single route.

### GitHub Pages

1. Build the project with `npm run build`.
2. Publish the contents of `dist/test-task-game/browser` using your preferred GitHub Pages workflow or action.
3. If deploying under a subpath, build with the appropriate `--base-href` value.

## Game Rules

- Enter a time limit `N` in milliseconds between `300` and `10000`.
- Press `Start` to begin a round sequence.
- One random blue cell becomes yellow.
- Click the yellow cell within `N` milliseconds to turn it green and score for the player.
- Miss the yellow cell and it turns red, scoring for the computer.
- Red and green cells are permanently locked and cannot be reused.
- Only one yellow cell is active at any time.
- The first side to reach 10 points wins and the modal shows the final result.

## Project Structure

```text
src/app/
  app.ts
  app.html
  app.scss
  core/
    models/
      game-cell.model.ts
      game-status.model.ts
      game-result.model.ts
  features/
    mini-game/
      components/
        game-board/
        game-cell/
        game-controls/
        result-modal/
        score-board/
      services/
        game-state.service.ts
      mini-game.component.ts
      mini-game.component.html
      mini-game.component.scss
```

## Architecture Notes

- `GameStateService` owns all mutable state via private writable signals.
- Components consume readonly signals or primitive inputs and communicate through service methods or outputs.
- Each round uses `setTimeout`, with explicit cleanup on restart, reset, and finish.
- Cell arrays are updated immutably to keep change detection predictable.

## Possible Improvements

- Persist best scores or preferred reaction time in local storage.
- Add focus trapping and initial focus management inside the modal.
- Add unit tests for service edge cases such as timer races and board exhaustion.
- Add subtle sound or motion preferences while respecting reduced-motion settings.
