import test from 'node:test';
import assert from 'node:assert/strict';
import { isLevelComplete } from '../src/index.js';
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

test('isLevelComplete returns true when all hands are empty', () => {
    const state = createTestState();

    state.hands = {
        p1: [],
        p2: []
    };
    assert.equal(isLevelComplete(state), true);
});

test('isLevelComplete returns false when one player has card', () => {
    const state = createTestState();
    state.hands.p1 = [];
    state.hands.p2 = [68];
    assert.equal(isLevelComplete(state), false);
});

test('isLevelComplete returns false when both players have cards', () => {
    const state = createTestState();
    assert.equal(isLevelComplete(state), false);
});

test('isLevelComplete returns false when the game status is waiting', () => {
    const state = createTestState();
    state.status = 'waiting';
    state.hands.p1 = [];
    state.hands.p2 = [];
    assert.equal(isLevelComplete(state), false);
});

test('isLevelComplete returns false when no hand records exist in state', () => {
    const state = createTestState();
    state.hands = {};
    assert.equal(isLevelComplete(state), false);
});