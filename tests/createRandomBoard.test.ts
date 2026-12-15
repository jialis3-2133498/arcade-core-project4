import test from 'node:test';
import assert from 'node:assert/strict';
import { createRandomBoard } from '../src/index.js';

type Position = {
    x: number;
    y: number;
};

test('createRandomBoard returns a 10x10 board', () => {
	const board = createRandomBoard();

	assert.equal(board.length, 10);
	for (const row of board) {
		assert.equal(row.length, 10);
	}
});

test('createRandomBoard initializes all cells with fired false', () => {
	const board = createRandomBoard();

	for (const row of board) {
		for (const cell of row) {
			assert.equal(cell.fired, false);
		}
	}
});

test('createRandomBoard contains exactly 17 occupied cells', () => {
	const board = createRandomBoard();
	let occupiedCells = 0;

	for (const row of board) {
		for (const cell of row) {
			if (cell.shipName !== null) {
				occupiedCells++;
			}
		}
	}
	assert.equal(occupiedCells, 17);
});

test('createRandomBoard places each ship with the correct length', () => {
	const board = createRandomBoard();
	const shipCounts = {
		carrier: 0,
		battleship: 0,
		cruiser: 0,
		submarine: 0,
		destroyer: 0
	};

	for (const row of board) {
		for (const cell of row) {
			const shipName = cell.shipName;

			if (shipName !== null && Object.hasOwn(shipCounts, shipName)) {
				const key = shipName as keyof typeof shipCounts;
				shipCounts[key]++;
			}
		}
	}
	assert.deepStrictEqual(shipCounts, {
		carrier: 5,
		battleship: 4,
		cruiser: 3,
		submarine: 3,
		destroyer: 2
	});
});

test('createRandomBoard initializes ships continuously in either horizontal or vertical direction', () => {
	const board = createRandomBoard();
	const shipPositions = {
		carrier: [] as Position[],
		battleship: [] as Position[],
		cruiser: [] as Position[],
		submarine: [] as Position[],
		destroyer: [] as Position[]
	};

	for (const [rowIndex, row] of board.entries()) {
		for (const [colIndex, cell] of row.entries()) {
			const shipName = cell.shipName;

			if (shipName !== null && Object.hasOwn(shipPositions, shipName)) {
				const key = shipName as keyof typeof shipPositions;

				shipPositions[key].push({
					x: colIndex,
					y: rowIndex
				});
			}
		}
	}
	for (const positions of Object.values(shipPositions)) {
		assert.ok(positions.length >= 2);

		// Identify the direction of each ship
		const horizontal = positions[0]!.y === positions[1]!.y;
		const vertical = positions[0]!.x === positions[1]!.x;

		for (let i = 1; i < positions.length; i++) {
			const previous = positions[i - 1]!;
			const current = positions[i]!;
			if (horizontal) {
				// Then this is horizontal
				assert.equal(current.y, previous.y);
				assert.equal(current.x, previous.x + 1);
			} else if (vertical) {
				// Then this is vertical
				assert.equal(current.x, previous.x);
				assert.equal(current.y, previous.y + 1);
			} else {
				assert.fail('Ship must be horizontal or vertical');
			}
		}
	}
});

test('createRandomBoard produces identical boards with the same random input', () => {
	const board1 = createRandomBoard(() => 0);
	const board2 = createRandomBoard(() => 0);
	assert.deepStrictEqual(board1, board2);
});
