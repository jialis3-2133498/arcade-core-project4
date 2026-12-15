import test from 'node:test';
import assert from 'node:assert/strict';
import { isGameOver } from '../src/index.js';
import type { GameState } from '../src/index.js';

function createTestState(): GameState {
    return {
        roomId: 'room1',
        creatorId: 'p1',
        status: 'playing',
        result: null,
        players: [
            {
                playerId: 'p1',
                username: 'Alice',
                connected: true
            },
            {
                playerId: 'p2',
                username: 'Bob',
                connected: true
            }
        ],
        level: 2,
        lives: 2,
        hands: {
            p1: [12, 35],
            p2: [24, 68]
        },
        pile: []
    };
}

test('isGameOver returns true when lives reach zero', () => {
    const state = createTestState();
    state.lives = 0;
    assert.equal(isGameOver(state), true);
});

test('isGameOver returns true when final level completed', () => {
    const state = createTestState();
    state.level = 5;
    state.hands.p1 = [];
    state.hands.p2 = [];
    assert.equal(isGameOver(state), true);
});

test('isGameOver returns false when final level in progress', () => {
    const state = createTestState();
    state.level = 5;
    state.hands.p1 = [12, 35];
    state.hands.p2 = [24, 68];
    assert.equal(isGameOver(state), false);
});

test('isGameOver returns false when intermediate level completed', () => {
    const state = createTestState();
    state.level = 3;
    state.hands.p1 = [];
    state.hands.p2 = [];
    assert.equal(isGameOver(state), false);
});

test('isGameOver returns true when the game is already finished', () => {
    const state = createTestState();
    state.level = 2;
    state.hands.p1 = [12, 35];
    state.hands.p2 = [24, 68];
    state.status = 'finished';
    assert.equal(isGameOver(state), true);
});

test('isGameOver returns false when the game is waiting for players', () => {
    const state = createTestState();
    state.level = 1;
    state.status = 'waiting';
    state.hands.p1 = [];
    state.hands.p2 = [];
    assert.equal(isGameOver(state), false);
});