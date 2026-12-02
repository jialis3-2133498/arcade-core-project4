import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyBoard } from "../src/index.js";

test('createEmptyBoard returns a 10x10 board', () => {
    const board = createEmptyBoard();

    assert.equal(board.length, 10);
    for (let y=0; y<10; y++) {
        assert.equal(board[y].length, 10);
    }
});

test('createEmptyBoard initializes every cell with shipName null and fired false', () => {
    const board = createEmptyBoard();

    for (let rowIndex=0; rowIndex<board.length; rowIndex++) {
        for (let colIndex=0; colIndex<board[rowIndex].length; colIndex++) {
            assert.equal(board[rowIndex][colIndex].shipName, null);
            assert.equal(board[rowIndex][colIndex].fired, false);
        }
    }
});

test('cells created by createEmptyBoard should refer to their own object, not sharing the same one', () => {
    const board = createEmptyBoard();

    assert.notEqual(board[0][0], board[0][1]);
    assert.notEqual(board[0][0], board[1][0]);

    board[0][0].fired = true;
    assert.equal(board[0][0].fired, true);
    assert.equal(board[0][1].fired, false);
    assert.equal(board[1][0].fired, false);
});