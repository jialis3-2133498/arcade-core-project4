import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyBoard, updateBoard } from "../src/index.js";

test('updateBoard records a hit when a ship is present', () => {
    const board = createEmptyBoard();
    board[5][3].shipName = "carrier";

    const newBoard = updateBoard(board, 3, 5);
    
    assert.equal(newBoard[5][3].shipName, "carrier");
    assert.equal(newBoard[5][3].fired, true);
});

test('updateBoard records a miss when a ship is not present', () => {
    const board = createEmptyBoard();

    const newBoard = updateBoard(board, 3, 5);
    
    assert.equal(newBoard[5][3].shipName, null);
    assert.equal(newBoard[5][3].fired, true);
});

test('updateBoard does not mutate the original board', () => {
    const board = createEmptyBoard();
    const newBoard = updateBoard(board, 3, 5);
    
    assert.equal(board[5][3].fired, false);
    assert.equal(newBoard[5][3].fired, true);
});

test('updateBoard creates independent board, row and cell objects', () => {
    const board = createEmptyBoard();
    const newBoard = updateBoard(board, 3, 5);
    
    assert.notEqual(board, newBoard);
    assert.notEqual(board[5], newBoard[5]);
    assert.notEqual(board[5][3], newBoard[5][3]);
    assert.notEqual(board[0][0], newBoard[0][0]);
});

test('updateBoard should preserve previous cell states', () => {
    const board = createEmptyBoard();
    board[0][0].shipName = "carrier";
    board[0][0].fired = true;
    board[0][1].shipName = "carrier";
  
    const newBoard = updateBoard(board, 3, 5);
    
    assert.equal(board[0][0].shipName, newBoard[0][0].shipName);
    assert.equal(board[0][0].fired, newBoard[0][0].fired);

    assert.equal(board[0][1].shipName, newBoard[0][1].shipName);
    assert.equal(board[0][1].fired, newBoard[0][1].fired);

    assert.equal(board[5][3].shipName, newBoard[5][3].shipName);
    assert.equal(newBoard[5][3].fired, true);
});

test('updateBoard throws errors when invalid coordinates given', () => {
    const board = createEmptyBoard();
    assert.throws(() => {
        updateBoard(board, -1, 5);
    }, /This is not a valid shot/);
    
});

test('updateBoard throws an error for a repeated shot', () => {
    const board = createEmptyBoard();
    const newBoard = updateBoard(board, 3, 5);

    assert.throws(() => {
        updateBoard(newBoard, 3, 5);
    }, /This is not a valid shot/);
    
});