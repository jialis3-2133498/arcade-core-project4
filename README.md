# @jialisheng/arcade-core

A lightweight TypeScript package that provides the core game logic for 2048, Battleship, and The Mind.

## Description

This package provides the core game logic for three games: 2048, Battleship, and The Mind.

For 2048, this package exports five functions: `move()`, `spawn()`, `canMove()`, `hasMoves()`, and `moveWithScore()`. These functions handle tile movement, merging, random tile generation, move validation, and score calculation.

For Battleship, this package exports five functions: `createEmptyBoard()`, `isValidShot(board, x, y)`, `updateBoard(board, x, y)`, `createRandomBoard(random)`, and `isGameComplete(board)`. These functions handle board generation, random ship placement, shot validation, board updates, and game completion detection.

For The Mind, this package exports four functions: `dealLevel()`, `playCard()`, `isLevelComplete()`, and `isGameOver()`. These functions handle random card distribution, card plays, life deduction, card discarding, level completion, and game completion detection.

The package also provides shared TypeScript definitions for The Mind's game state, player information, and WebSocket message protocol.

The package is independent of UI frameworks and can be used in both browser and Node.js environments. It is written in TypeScript and distributed as JavaScript with TypeScript declaration files (`.d.ts`).


## Installation

Install the package using npm:

```bash
npm install @jialisheng/arcade-core
```

## Usage

### 2048
```javascript
import { move, spawn, canMove, hasMoves } from "@jialisheng/arcade-core";

const board = [
  [2, 0, 2, 4],
  [0, 4, 4, 0],
  [2, 2, 2, 2],
  [0, 0, 0, 0],
];

const newBoard = move(board, "left");

console.log(newBoard);
```

Expected output:

```javascript
[
  [4, 4, 0, 0],
  [8, 0, 0, 0],
  [4, 4, 0, 0],
  [0, 0, 0, 0],
];
```
### Battleship
```javascript
import {
  createRandomBoard,
  isValidShot,
  updateBoard,
  isGameComplete
} from "@jialisheng/arcade-core";

const board = createRandomBoard();

const x = 3;
const y = 5;

if (isValidShot(board, x, y)) {
    const newBoard = updateBoard(board, x, y);

    console.log(newBoard[y][x].fired);
    console.log(isGameComplete(newBoard));
}
```

Expected output:

```javascript
true
false
```

The Battleship board is a 10x10 two-dimensional array.
Each cell contains two properties: `shipName` and `fired`.

Coordinates are zero-based, where `x` represents the column
index and `y` represents the row index. A cell is accessed
using `board[y][x]`.

### The Mind

```javascript
import {
    dealLevel,
    playCard,
    isLevelComplete,
    isGameOver
} from "@jialisheng/arcade-core";

const hands = dealLevel(2, 2, () => 0);

console.log(hands);
```

Expected output:

```javascript
[
    [1, 2],
    [3, 4]
]
```

The Mind is a cooperative card game for 2 to 4 players.
Players play cards in ascending order without a fixed turn order.

Each player receives a number of cards equal to the current level.
An incorrect play costs the team one life and discards all remaining
cards lower than the played card.

The team starts with a number of lives equal to the number of players.
The game contains five levels. The team wins by completing the final
level with at least one remaining life and loses when all lives are exhausted.

The package provides the core game rules, while the backend is responsible
for room management, level transitions, authentication, WebSocket
communication, and game state synchronization.


## API Reference
### 2048
#### `move(board, direction)`

Slides and merges tiles on the board in the specified direction. It returns a new board without modifying the original board.

This function does not spawn a new tile; use `spawn()` separately after a valid move.

The `direction` parameter accepts four possible values: `"left"`, `"right"`, `"up"`, and `"down"`.

#### `spawn(board, rng)`

Randomly selects an empty cell and generates a new tile with a value of either 2 or 4. There is a 90% probability of generating a 2 and a 10% probability of generating a 4.

It returns a new board without modifying the original board.

The `rng` parameter is optional and defaults to `Math.random`. It must be a function that returns a number between 0 (inclusive) and 1 (exclusive).

If no empty cells are available, the function returns a new board with the same contents.

#### `canMove(board, direction)`

Checks whether moving the tiles in the specified direction would change the board.

It returns `true` if the move is possible and `false` otherwise.

#### `hasMoves(board)`

Checks whether at least one valid move remains in any of the four directions.

It returns `true` if a valid move exists and `false` if no moves are possible.

#### `moveWithScore(board, direction)`

Slides and merges tiles in the specified direction and calculates the score earned from merging tiles.

It returns a new board without modifying the original board. Like `move()`, this function does not spawn a new tile.

**Parameters:**

- `board`: A two-dimensional array representing the game board.
- `direction`: One of `"left"`, `"right"`, `"up"`, or `"down"`.

**Returns:**

An object containing:

- `board`: The updated board after the move.
- `score`: The points earned from merges during this move.

**Example:**

```javascript
import { moveWithScore } from "@jialisheng/arcade-core";

const board = [
  [2, 2, 0, 0],
  [4, 4, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

const result = moveWithScore(board, "left");

console.log(result.board);
// [
//     [4, 0, 0, 0],
//     [8, 0, 0, 0],
//     [0, 0, 0, 0],
//     [0, 0, 0, 0]
// ]

console.log(result.score); // 12
```
---
### Battleship

#### Board Structure

The Battleship board is a 10x10 two-dimensional array.
Each cell is represented by an object containing two properties:

- `shipName`: The name of the ship occupying the cell,
  or `null` if no ship is present.
- `fired`: A boolean indicating whether the cell has been fired at.

Example of an empty cell:

```javascript
{
    shipName: null,
    fired: false
}
```

The board uses zero-based coordinates, where `x` represents
the column index and `y` represents the row index.
A cell is accessed using `board[y][x]`.

#### `createEmptyBoard()`

Creates and returns an empty 10x10 board.

Each cell is initialized with `shipName` set to `null`
and `fired` set to `false`.

All cells are independent objects.

#### `isValidShot(board, x, y)`

Checks whether a shot at the specified coordinates is valid.

A shot is valid if:

- Both `x` and `y` are integers.
- Both coordinates are within the board boundaries (0 to 9).
- The target cell has not already been fired at.

It returns `true` if the shot is valid and `false` otherwise.

The presence of a ship does not affect shot validity.

#### `updateBoard(board, x, y)`

Updates the board by setting the `fired` property of the
target cell to `true`.

It returns a new board without modifying the original board.
All existing ship placements and previous shot states are preserved.

If the shot is invalid, the function throws an error.

#### `createRandomBoard(random)`

Creates a 10x10 board and randomly places five ships.

| Ship | Length |
| --- | ---: |
| Carrier | 5 |
| Battleship | 4 |
| Cruiser | 3 |
| Submarine | 3 |
| Destroyer | 2 |

All ships are placed horizontally or vertically within the
board boundaries without overlapping.

Each ship occupies a continuous sequence of cells.

All cells are initially unfired.

The `random` parameter is optional and defaults to `Math.random`.
It must be a function that returns a number between
0 (inclusive) and 1 (exclusive).

#### `isGameComplete(board)`

Checks whether all cells occupied by ships have been fired at.

It returns `true` if all ship cells have been hit and
`false` if at least one ship cell remains unhit.

An empty board also returns `true` because it contains
no unhit ship cells.

Unfired cells without ships do not prevent game completion.

---

### The Mind

#### `dealLevel(level, playerCount, random)`

Randomly distributes cards to all players for the specified level.

**Parameters:**

- `level`: An integer between 1 and 5.
- `playerCount`: An integer between 2 and 4.
- `random`: An optional random function that defaults to `Math.random`.
  It must return a number between 0 (inclusive) and 1 (exclusive).

**Returns:**

A two-dimensional array containing each player's hand.

Each player receives a number of cards equal to the current level.
All cards are unique within the level, have integer values between
1 and 100, and are sorted in ascending order within each hand.

The function throws an error if the level or player count is invalid.

#### `playCard(state, playerId)`

Plays the lowest card from the specified player's hand.

**Parameters:**

- `state`: The current server-side game state.
- `playerId`: The unique identifier of the player playing a card.

**Returns:**

A new game state containing the updated hands, remaining lives,
and played card pile.

If another player holds a card lower than the played card:

- The team loses one life.
- All remaining cards lower than the played card are discarded.
- The played card is added to the pile.

Only one life is deducted per incorrect play, regardless of how many
cards are discarded.

The original game state is not modified.

The function throws an error if the game is not in progress,
the game is over, the player does not exist, or the player has no cards.

#### `isLevelComplete(state)`

Checks whether all players have completed the current level.

It returns `true` when the game is in the `playing` state,
hand records exist, and all recorded player hands are empty.

Otherwise, it returns `false`.

#### `isGameOver(state)`

Checks whether the game has ended.

It returns `true` if:

- The game is already marked as `finished`.
- The game is in progress and the team has no remaining lives.
- The team has completed the final level.

Otherwise, it returns `false`.

This function does not modify the game status or result.
Level transitions and final game state updates are handled by the backend.

#### `MAX_LEVEL`

An exported constant representing the maximum number of levels.

The current value is `5`.

## Shared TypeScript Types

The package exports shared TypeScript types for The Mind.
Both the frontend and backend can import these types from the same package
instead of maintaining separate type definitions.

```typescript
import type {
    GameStatus,
    GameResult,
    Player,
    GameState,
    ClientPlayer,
    ClientGameState,
    ClientMessage,
    ServerMessage
} from "@jialisheng/arcade-core";
```

| Type | Description |
| --- | --- |
| `GameStatus` | Represents the current game status. |
| `GameResult` | Represents the final game result. |
| `Player` | Represents player identity and connection status. |
| `GameState` | Represents the complete server-side game state. |
| `ClientPlayer` | Represents player information and remaining card count. |
| `ClientGameState` | Represents a personalized game state for a client. |
| `ClientMessage` | Defines messages sent from the client to the server. |
| `ServerMessage` | Defines messages sent from the server to the client. |

### Game State Privacy

The server-side `GameState` contains the hands of all players.

The `ClientGameState` contains only the receiving player's own hand
and the remaining card counts of other players.

The backend is responsible for constructing personalized client states
before sending them to clients.

### WebSocket Message Protocol

The WebSocket message protocol is defined using TypeScript discriminated
unions. Each message contains a `type` property that identifies its structure.

#### Client Messages

| Message Type | Properties | Description |
| --- | --- | --- |
| `authenticate` | `ticket` | Requests WebSocket authentication. |
| `join_room` | `roomId` | Requests connection to a game room. |
| `start_game` | `roomId` | Requests to start a game. |
| `play_card` | `roomId`, `level`, `card` | Requests to play a card. |
| `leave_room` | `roomId` | Requests to leave a game room. |

#### Server Messages

| Message Type | Properties | Description |
| --- | --- | --- |
| `authenticated` | `playerId` | Confirms successful authentication. |
| `room_state` | `state` | Provides a personalized client game state. |
| `error` | `code`, `message` | Reports an error to the client. |

These shared types provide a compile-time contract between the frontend
and backend. Runtime message validation and game state synchronization
are handled by the backend.


## Development and Build

Install the development dependencies:

```bash
npm ci
```

Run TypeScript type checking without generating output files:

```bash
npm run typecheck
```

Compile the TypeScript source code:

```bash
npm run build
```

The TypeScript source files are located in the `src/` directory.
The compiled JavaScript files and TypeScript declaration files
are generated in the `dist/` directory.

TypeScript strict mode is enabled.

## Testing

Run the unit tests using the Node.js native test runner:

```bash
npm test
```

The test command automatically compiles the TypeScript source code
before running the unit tests against the compiled JavaScript files.

The package contains 85 unit tests:

| Game | Number of Tests |
| --- | ---: |
| 2048 | 31 |
| Battleship | 27 |
| The Mind | 27 |
| Total | 85 |

The 2048 unit tests cover directional movement, tile merging,
move validation, random tile generation, score calculation,
and edge cases.

The Battleship unit tests cover board generation, shot validation,
board updates, ship placement, ship lengths, ship orientation,
ship continuity, and game completion detection.

The Mind unit tests cover card distribution, card uniqueness,
card ordering, input validation, deterministic random functions,
correct and incorrect card plays, life deduction, card discarding,
level completion, and game completion.

The tests also verify that game state and board update operations
do not modify the original state.

## Version Information

The package is published on npm as
[@jialisheng/arcade-core](https://www.npmjs.com/package/@jialisheng/arcade-core).

Version `0.3.0` introduces The Mind core game logic, migrates the
package from JavaScript to TypeScript, and provides shared TypeScript
definitions for frontend and backend communication.

The existing 2048 and Battleship functions remain available.

See [CHANGELOG.md](CHANGELOG.md) for version history.


## Related Projects

This package provides shared game logic and TypeScript definitions
for the following CS5610 Project 4 repositories:

- [Arcade Frontend](https://github.com/jialis3-2133498/arcade-project4)
- [Arcade Backend API](https://github.com/jialis3-2133498/arcade-api-project4)
- [Arcade Core](https://github.com/jialis3-2133498/arcade-core-project4)

The arcade application features 2048, a mini crossword puzzle,
Battleship, and The Mind.


## Author

Jiali Sheng

CS5610 — Web Development, Fall 2026

Northeastern University
