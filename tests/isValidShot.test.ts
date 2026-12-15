import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmptyBoard, isValidShot } from '../src/index.js';

test('isValidShot returns true for valid coordinates', () => {
	const board = createEmptyBoard();

	assert.equal(isValidShot(board, 3, 5), true);
	assert.equal(isValidShot(board, 0, 0), true);
	assert.equal(isValidShot(board, 9, 9), true);
});

test('isValidShot returns false for negative coordinates', () => {
	const board = createEmptyBoard();

	assert.equal(isValidShot(board, -1, 5), false);
	assert.equal(isValidShot(board, 5, -1), false);
});

test('isValidShot returns false for out-of-bounds coordinates', () => {
	const board = createEmptyBoard();

	assert.equal(isValidShot(board, 10, 5), false);
	assert.equal(isValidShot(board, 5, 10), false);
});

test('isValidShot returns false for non-integer coordinates', () => {
	const board = createEmptyBoard();

	assert.equal(isValidShot(board, 5.5, 5), false);
	assert.equal(isValidShot(board, 3.2, 1.6), false);
	assert.equal(isValidShot(board, 7, 6.2), false);
});

test('isValidShot returns false for non-numeric coordinates', () => {
	const board = createEmptyBoard();

	// @ts-expect-error: Intentionally testing an invalid coordinate
	assert.equal(isValidShot(board, '2', 5), false);
	// @ts-expect-error: Intentionally testing an invalid coordinate
	assert.equal(isValidShot(board, 3, '1'), false);
});

test('isValidShot returns true for unfired cells with or without ships', () => {
	const board = createEmptyBoard();

	board[3]![3]!.shipName = 'carrier';
	board[3]![3]!.fired = false;
	assert.equal(isValidShot(board, 3, 3), true);

	board[3]![2]!.fired = false;
	assert.equal(isValidShot(board, 2, 3), true);
});

test('isValidShot returns false for fired cells with or without ships', () => {
	const board = createEmptyBoard();

	board[3]![3]!.shipName = 'carrier';
	board[3]![3]!.fired = true;
	assert.equal(isValidShot(board, 3, 3), false);

	board[3]![2]!.fired = true;
	assert.equal(isValidShot(board, 2, 3), false);
});
