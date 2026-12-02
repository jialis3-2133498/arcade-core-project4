# @jialisheng/arcade-core

A lightweight JavaScript package that provides the core game logic for the 2048 and Battleship.

## Description

This package provides the core game logic for two games: 2048 and Battleship.

For the 2048, this package exports five functions: `move()`, `spawn()`, `canMove()`, `hasMoves()`, and `moveWithScore()`. These functions handle tile movement, merging, random tile generation, move validation, and score calculation.

For Battleship, this package exports five functions: `createEmptyBoard()`, `isValidShot(board, x, y)`, `updateBoard(board, x, y)`, `createRandomBoard(random)`, and `isGameComplete(board)`. These functions handle board generation, random ship placement, shot validation, board updates, and game completion detection.

The package is independent of UI frameworks and can run in a Node.js environment.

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

## Testing

Run the unit tests using Node.js:

```bash
npm test
```

The package contains 58 unit tests, including 31 tests
for 2048 and 27 tests for Battleship.

The 2048 unit tests cover directional movement, tile merging,
move validation, random tile generation, score calculation,
and edge cases.

The Battleship unit tests cover board generation, shot validation,
board updates, ship placement, ship lengths, ship orientation,
ship continuity, and game completion detection.

The tests also verify that board update operations do not modify
the original board.

## Version Information

The package is published on npm as 
[@jialisheng/arcade-core](https://www.npmjs.com/package/@jialisheng/arcade-core).

Version `0.2.0` introduces the Battleship core game logic 
while maintaining compatibility with the existing 2048 functions.

See [CHANGELOG.md](CHANGELOG.md) for version history.

## Related Project

This package is used by 
[Jiali Sheng's Arcade](https://github.com/jialis3-2133498/cs5610-project2-arcade),
a SvelteKit application featuring 2048, a mini crossword puzzle,
and Battleship.

The package provides shared game logic for both the frontend
application and the Battleship backend API.

## Author

Jiali Sheng

CS5610 — Web Development, Fall 2026

Northeastern University
