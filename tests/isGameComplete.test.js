import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyBoard, createRandomBoard, isGameComplete} from "../src/index.js";

test('isGameComplete returns true for an empty board', () => {
    const board = createEmptyBoard();

    assert.equal(isGameComplete(board), true);
});

test('isGameComplete returns false when no ships have been hit', () => {
    const board = createRandomBoard();

    assert.equal(isGameComplete(board), false);
});

test('isGameComplete returns false when some ship cells remain unhit', () => {
    const board = createEmptyBoard();
    board[0][0].shipName = "carrier";
    board[0][0].fired = true;

    board[0][1].shipName = "carrier";
    board[0][1].fired = true;

    board[0][2].shipName = "carrier";
    board[0][2].fired = false;
    assert.equal(isGameComplete(board), false);
});

test('isGameComplete returns true when all ship cells have been hit', () => {
    const board = createRandomBoard();
    for (let rowIndex=0; rowIndex<board.length; rowIndex++) {
        for (let colIndex=0; colIndex<board[rowIndex].length; colIndex++) {
            if (board[rowIndex][colIndex].shipName !== null) {
                board[rowIndex][colIndex].fired = true;
            }
        }
    }
    assert.equal(isGameComplete(board), true);
});