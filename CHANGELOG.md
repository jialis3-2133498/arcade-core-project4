# Changelog

All notable changes to this package will be documented in this file.

## [0.3.0] - 2026-12-11

### Added

- Added `dealLevel(level, playerCount, random)` to distribute unique cards to players based on the current level.
- Added `playCard(state, playerId)` to handle card plays, life deduction, and card discarding without modifying the original game state.
- Added `isLevelComplete(state)` to determine whether all players have completed the current level.
- Added `isGameOver(state)` to determine whether the game has ended.
- Added the exported `MAX_LEVEL` constant to define the maximum number of levels.
- Added shared TypeScript definitions for game states, player information, and personalized client states.
- Added shared WebSocket message types using TypeScript discriminated unions.
- Added 27 unit tests for The Mind core game logic.

### Changed

- Migrated the existing 2048 and Battleship game logic from JavaScript to TypeScript.
- Enabled strict TypeScript type checking.
- Added explicit parameter types, return types, and runtime checks for potentially undefined array elements.
- Configured the TypeScript build pipeline to generate JavaScript and declaration files in the `dist/` directory.
- Updated npm package entry points to support TypeScript declarations.
- Added build, type-checking, and prepack scripts.
- Updated existing unit tests to import the compiled JavaScript files.

### Documentation

- Updated README to include The Mind usage examples and API documentation.
- Documented shared TypeScript types and the WebSocket message protocol.
- Documented the separation between server-side and client-side game states.
- Added TypeScript development and build instructions.
- Updated testing information to cover all three games.

### Notes

- Preserved existing 2048 and Battleship functionality covered by regression tests.
- All 85 unit tests passed, including 31 tests for 2048, 27 tests for Battleship, and 27 tests for The Mind.
- TypeScript strict type checking and compilation passed without errors.
- WebSocket communication, room management, and game state synchronization are handled separately by the backend.


## [0.2.0] - 2026-12-01

### Added

- Added `createEmptyBoard()` to create an empty 10x10 Battleship board.
- Added `isValidShot(board, x, y)` to validate shot coordinates and prevent repeated shots.
- Added `updateBoard(board, x, y)` to record shots and return a new board without modifying the original board.
- Added `createRandomBoard(random)` to randomly place five ships within the board boundaries without overlapping.
- Added `isGameComplete(board)` to determine whether all ship cells have been hit.
- Added 27 unit tests for the Battleship core game logic.

### Documentation

- Updated README to include Battleship usage examples and API documentation.
- Documented the Battleship board structure, coordinate system, ship lengths, and function behavior.
- Updated testing information to cover both 2048 and Battleship.

### Notes

- Preserved backward compatibility with all existing 2048 functions.
- All 58 unit tests passed, including 31 tests for 2048 and 27 tests for Battleship.

## [0.1.2] - 2026-11-07

### Documentation

- Updated README with complete API documentation for all five exported functions.
- Added usage examples, version information, and links to the Arcade application.
- Clarified the behavior of `moveWithScore()`, including score calculation and board immutability.

### Notes

- No changes to the package's functionality or public API.

## [0.1.1] - 2026-11-06

### Added

- Added `moveWithScore(board, direction)` to return the updated board
  and points earned from merges.
- Added unit tests for scoring, merge behavior, immutability, and
  invalid directions.

### Changed

- Refactored `move()` to reuse `moveWithScore()` while preserving
  its original return type.
- Removed redundant movement helper functions.

## [0.1.0] - Initial Release

### Added

- Implemented move(board, direction) to slide and merge tiles in all four directions.

- Implemented canMove(board, direction) to validate moves.

- Implemented hasMoves(board) to determine whether any valid moves remain.

- Implemented spawn(board, rng) to generate a new tile in a randomly selected empty cell.

- Added unit tests using the Node.js built-in test runner.

- Added a README with installation instructions, usage examples, and API documentation.
