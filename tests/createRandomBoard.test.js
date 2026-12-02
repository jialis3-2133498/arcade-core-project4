import test from "node:test";
import assert from "node:assert/strict";
import { createRandomBoard } from "../src/index.js";

test('createRandomBoard returns a 10x10 board', () => {
    const board = createRandomBoard();

    assert.equal(board.length, 10);
    for (let y=0; y<10; y++) {
        assert.equal(board[y].length, 10);
    }
});

test('createRandomBoard initializes all cells with fired false', () => {
    const board = createRandomBoard();

    for (let rowIndex=0; rowIndex<board.length; rowIndex++) {
        for (let colIndex=0; colIndex<board[rowIndex].length; colIndex++) {
            assert.equal(board[rowIndex][colIndex].fired, false);
        }
    }
});

test('createRandomBoard contains exactly 17 occupied cells', () => {
    const board = createRandomBoard();
    let occupiedCells = 0;

    for (let rowIndex=0; rowIndex<board.length; rowIndex++) {
        for (let colIndex=0; colIndex<board[rowIndex].length; colIndex++) {
            if (board[rowIndex][colIndex].shipName !== null) {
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

    for (let rowIndex=0; rowIndex<board.length; rowIndex++) {
        for (let colIndex=0; colIndex<board[rowIndex].length; colIndex++) {
            if ((board[rowIndex][colIndex].shipName !== null) &&
                (board[rowIndex][colIndex].shipName in shipCounts)) {
                shipCounts[board[rowIndex][colIndex].shipName]++;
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
        carrier: [],
        battleship: [],
        cruiser: [],
        submarine: [],
        destroyer: []
    };

    for (let rowIndex=0; rowIndex<board.length; rowIndex++) {
        for (let colIndex=0; colIndex<board[rowIndex].length; colIndex++) {
            if ((board[rowIndex][colIndex].shipName !== null) &&
                (board[rowIndex][colIndex].shipName in shipPositions)) {
                shipPositions[board[rowIndex][colIndex].shipName].push({
                    x: colIndex,
                    y: rowIndex
                })
            }
        }
    }
    for (const shipName in shipPositions) {
        const positions = shipPositions[shipName];
        assert.ok(positions.length>=2);
        
        // Identify the direction of each ship
        const horizontal = positions[0].y === positions[1].y;
        const vertical = positions[0].x === positions[1].x;

        for (let i=1; i<positions.length; i++){
            const previous = positions[i-1];
            const current = positions[i];
            if (horizontal) {
                // Then this is horizontal
                assert.equal(current.y, previous.y);
                assert.equal(current.x, previous.x+1);
            }else if (vertical) {
                // Then this is vertical
                assert.equal(current.x, previous.x);
                assert.equal(current.y, previous.y+1);
            }else {
                assert.fail("Ship must be horizontal or vertical");
            }
        } 
    }
});

test('createRandomBoard produces identical boards with the same random input', () => {
    const board1 = createRandomBoard(() => 0);
    const board2 = createRandomBoard(() => 0);
    assert.deepStrictEqual(board1, board2);
});