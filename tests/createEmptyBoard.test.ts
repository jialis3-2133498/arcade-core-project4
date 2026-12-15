import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmptyBoard } from '../src/index.js';

test('createEmptyBoard returns a 10x10 board', () => {
	const board = createEmptyBoard();

	assert.equal(board.length, 10);
	for (const row of board) {
		assert.equal(row.length, 10);
	}
});

test('createEmptyBoard initializes every cell with shipName null and fired false', () => {
	const board = createEmptyBoard();

	for (const row of board) {
		for (const cell of row) {
			assert.equal(cell.shipName, null);
			assert.equal(cell.fired, false);
		}
	}
});

test('cells created by createEmptyBoard should refer to their own object, not sharing the same one', () => {
	const board = createEmptyBoard();

	assert.notEqual(board[0]![0]!, board[0]![1]!);
	assert.notEqual(board[0]![0]!, board[1]![0]!);

	board[0]![0]!.fired = true;
	assert.equal(board[0]![0]!.fired, true);
	assert.equal(board[0]![1]!.fired, false);
	assert.equal(board[1]![0]!.fired, false);
});
